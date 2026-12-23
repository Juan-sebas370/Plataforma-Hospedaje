package com.hotelsebasitian.service;

import com.hotelsebasitian.entity.Reserva;
import com.hotelsebasitian.entity.TarifaReserva;
import com.hotelsebasitian.repository.TarifaReservaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Tarifas de reserva (editables desde SOGO) y cálculo del precio en el
 * servidor. El precio que envía el navegador se ignora: el total se calcula
 * aquí con las tarifas de la base de datos, para que nadie pueda pagar menos
 * manipulando la página.
 *
 * Regla (la misma que muestra la web): tarifa por persona de la temporada de
 * llegada × noches (pasadía / grupo: × 1 día). Adultos y niños de 11 años en
 * adelante pagan tarifa completa, de 4 a 10 años el 60 % y de 0 a 3 años no pagan.
 */
@Service
@RequiredArgsConstructor
public class TarifaService {

    private final TarifaReservaRepository tarifas;
    private final CalendarioTemporadas calendario;

    @Transactional(readOnly = true)
    public List<TarifaReserva> listar() {
        return tarifas.findAll();
    }

    /** Sincroniza las tarifas 2027 para que el reservador y el backend usen los mismos valores. */
    @EventListener(ApplicationReadyEvent.class)
    @Transactional
    public void crearTarifasIniciales() {
        LocalDateTime ahora = LocalDateTime.now();
        actualizarTarifa("individual", "Hospedaje individual", 55000.0, 65000.0, 75000.0,
                null, null, null, ahora);
        actualizarTarifa("familiar", "Grupo familiar", 44000.0, 55000.0, 64000.0,
                null, null, null, ahora);
        actualizarTarifa("pasadia", "Pasadía", 25000.0, 30000.0, 40000.0,
                12000.0, 15000.0, 20000.0, ahora);
        actualizarTarifa("grupal", "Equipo de trabajo", 20000.0, 25000.0, 35000.0,
                null, null, null, ahora);
    }

    private void actualizarTarifa(String tipo, String nombre, double baja, double media, double alta,
                                  Double ninoBaja, Double ninoMedia, Double ninoAlta,
                                  LocalDateTime ahora) {
        TarifaReserva tarifa = tarifas.findByTipoReserva(tipo)
                .orElseGet(() -> new TarifaReserva(null, tipo, nombre, baja, media, alta,
                        ninoBaja, ninoMedia, ninoAlta, ahora));
        tarifa.setNombre(nombre);
        tarifa.setPrecioBaja(baja);
        tarifa.setPrecioMedia(media);
        tarifa.setPrecioAlta(alta);
        tarifa.setPrecioNinoBaja(ninoBaja);
        tarifa.setPrecioNinoMedia(ninoMedia);
        tarifa.setPrecioNinoAlta(ninoAlta);
        tarifa.setFechaModificacion(ahora);
        tarifas.save(tarifa);
    }

    /** Calcula y fija en la reserva: temporada, noches, precio por noche y total. */
    @Transactional(readOnly = true)
    public void aplicarPrecio(Reserva reserva) {
        String tipo = reserva.getTipoReserva() == null ? "individual" : reserva.getTipoReserva();
        TarifaReserva tarifa = tarifas.findByTipoReserva(tipo)
                .orElseThrow(() -> new RuntimeException("No hay tarifa configurada para el tipo de reserva " + tipo));
        if (reserva.getFechaIngreso() == null) {
            throw new RuntimeException("La reserva necesita fecha de ingreso");
        }

        String temporada = temporada(reserva.getFechaIngreso());
        double porPersona = tarifa.precioEn(temporada);
        double porNino = tarifa.precioNinoEn(temporada, porPersona);
        int adultos = valor(reserva.getHuespedes());
        int ninos11 = valor(reserva.getNinos11());
        int ninos10 = valor(reserva.getNinos10());
        if (adultos < 1) throw new RuntimeException("Debe haber al menos un adulto en la reserva");

        double porNoche = (adultos + ninos11) * porPersona + ninos10 * porNino;
        boolean deDia = "pasadia".equals(tipo) || "grupal".equals(tipo);
        int noches = deDia ? 1 : Math.max(valor(reserva.getNoches()), 1);

        reserva.setTemporada(temporada);
        reserva.setNoches(noches);
        reserva.setPrecioNoche(porNoche);
        reserva.setPrecioTotal(porNoche * noches);
    }

    /** Temporada del día según el calendario que se gestiona en SOGO (Alojamiento › Tarifas y temporadas). */
    public String temporada(LocalDate d) {
        return calendario.temporada(d);
    }

    private int valor(Integer n) {
        return n == null ? 0 : Math.max(n, 0);
    }
}
