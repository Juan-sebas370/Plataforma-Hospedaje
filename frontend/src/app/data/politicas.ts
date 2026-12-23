// =====================================================================
// Política de reservas y cancelación · Reglamento interno · Política de
// tratamiento de datos personales (Ley 1581 de 2012).
//
// El huésped las acepta en el último paso de la reserva y el backend guarda
// la fecha y la VERSION_POLITICAS aceptada. Si se cambia cualquier texto
// de fondo, se actualiza la versión aquí y en ReservaService.VERSION_POLITICAS.
// =====================================================================

export const VERSION_POLITICAS = '2027-01-01';
export const VIGENTE_DESDE = '1 de enero de 2027';
/** La misma fecha, para mostrarla en el idioma elegido. */
export const VIGENTE_DESDE_ISO = '2027-01-01';

/** Datos del hospedaje (GET /api/hospedaje, editables en SOGO). Vacíos → se usan los de por defecto. */
export interface DatosHospedaje {
  nombre: string;
  razonSocial: string;
  nit: string;
  rnt: string;
  direccion: string;
  correo: string;
  telefonos: string;
  whatsapp: string;
}

export const HOSPEDAJE_POR_DEFECTO: DatosHospedaje = {
  nombre: 'Hospedaje Sebastián',
  razonSocial: '',
  nit: '',
  rnt: '',
  direccion: 'Carrera 3 # 5-65, Segundo Piso, Filandia, Quindío',
  correo: 'hospedajesebastianfilandia@gmail.com',
  telefonos: '+57 311 340 8867 · +57 314 755 6717',
  whatsapp: '+57 311 340 8867',
};

export type IdPolitica = 'reserva' | 'reglamento' | 'datos';

export interface SeccionPolitica {
  titulo: string;
  parrafos?: string[];
  puntos?: string[];
}

export interface DocumentoPolitica {
  id: IdPolitica;
  titulo: string;
  corto: string;
  intro: string;
  secciones: SeccionPolitica[];
}

export function documentosPoliticas(h: DatosHospedaje): DocumentoPolitica[] {
  const contacto = `${h.correo} o por WhatsApp al ${h.whatsapp}`;
  const responsable = [
    h.razonSocial || h.nombre,
    h.razonSocial && h.razonSocial !== h.nombre ? `(nombre comercial: ${h.nombre})` : '',
    h.nit ? `· NIT ${h.nit}` : '',
    h.rnt ? `· RNT ${h.rnt}` : '',
  ].filter(Boolean).join(' ');

  return [
    {
      id: 'reserva',
      titulo: 'Políticas de reserva y servicio',
      corto: 'Reservas y servicio',
      intro: `Estas condiciones aplican a las reservas y servicios contratados en ${h.nombre}. Al confirmar una reserva declaras que las leíste y las aceptas.`,
      secciones: [
        {
          titulo: 'Compromiso legal y formalización',
          puntos: [
            'El establecimiento cumple con los requisitos legales exigidos por la Ruta de la Formalización del sector turismo en Colombia.',
            'Adoptamos el código de conducta contra la explotación sexual comercial de niños, niñas y adolescentes. Rechazamos y denunciamos cualquier conducta que vulnere sus derechos.',
            'La operación inicial del segundo piso está enfocada exclusivamente en Grupos Familiares, Pasadías y Equipos de Trabajo.',
          ],
        },
        {
          titulo: 'Canal oficial y confirmación',
          puntos: [
            'El Hospedaje Sebastián Filandia se reserva el derecho de admisión y permanencia.',
            `Toda solicitud de reserva, cotización, soporte de pago, documentación de huéspedes y contratación de servicios adicionales se tramita por ${contacto}.`,
            'Para bloquear la fecha de manera exclusiva se paga un anticipo del 50 % del valor total y se envía el comprobante al canal oficial. El pago queda sujeto a verificación bancaria.',
            'El 50 % restante se cancela al momento de la llegada, antes del ingreso.',
            'El titular o líder del grupo debe diligenciar y enviar antes de la llegada la Planilla de Registro con los datos exigidos para la Tarjeta de Registro de Alojamiento (TRA) y el Sistema de Información para el Reporte de Extranjeros (SIRE).',
            'El huésped debe informar su hora estimada de llegada y mantener comunicación con el área de reservas. La factura electrónica o documento equivalente se emitirá a nombre del titular o líder del grupo.',
          ],
        },
        {
          titulo: 'Depósito de garantía',
          puntos: [
            'Al ingresar se solicita un depósito reembolsable de $350.000 COP.',
            'El depósito respalda la integridad de la dotación de cocina, lencería, mobiliario, juegos, llaves e instalaciones del segundo piso.',
            'Se reembolsa por transferencia bancaria en un plazo máximo de 24 horas posteriores al check-out, previa verificación del inventario.',
            'Si ocurren daños o faltantes que superen el depósito, el titular asumirá la diferencia.',
          ],
        },
        {
          titulo: 'Horarios, salida tardía y capacidad',
          puntos: [
            'Alojamiento: check-in desde las 3:00 p.m.; check-out hasta las 12:00 m.',
            'Los horarios específicos de Pasadía y Equipos de Trabajo se rigen según el paquete contratado.',
            'La salida tardía está sujeta a disponibilidad y aprobación previa por escrito. Tiene un costo de $20.000 COP por hora hasta las 2:00 p.m.',
            'Entre las 2:00 p.m. y las 5:00 p.m. se cobra el 50 % de una noche; después de las 5:00 p.m. se cobra el 100 % de la tarifa nocturna.',
            'El segundo piso opera para grupos con un mínimo de 8 y un máximo de 14 personas.',
            'Solo ingresan las personas registradas en la planilla. Para incluir asistentes adicionales antes del ingreso, se debe solicitar autorización y pagar el valor correspondiente, sin superar las 14 personas.',
            'No se permiten visitantes externos no registrados.',
            'No se suministran camas extras ni cunas.',
            'Debido a la estructura del inmueble, no contamos con ascensor ni rampa para personas en silla de ruedas.',
          ],
        },
        {
          titulo: 'Cancelaciones, cambios y fuerza mayor',
          puntos: [
            'Toda solicitud de cancelación o modificación debe enviarse por escrito al correo oficial o al WhatsApp oficial.',
            'Con 15 días calendario o más de anticipación: reembolso del 100 % del anticipo, descontando costos financieros si aplican, o reprogramación sin penalidad.',
            'Entre 7 y 14 días calendario de anticipación: se retiene el 50 % del anticipo. Si el cliente opta por reprogramar por única vez, el saldo queda sujeto a disponibilidad y ajuste de tarifa según temporada.',
            'Con menos de 7 días calendario de anticipación o en caso de No-Show: se retiene el 100 % del anticipo.',
            'Se permite reemplazar nombres de huéspedes registrados sin costo hasta 24 horas antes del ingreso, respetando el cupo contratado.',
            'Grupo Familiar: no se cobra penalidad por incapacidad médica grave o fallecimiento del titular o de un familiar en primer grado de consanguinidad que viaje en el grupo, cierre vial oficial hacia Filandia o cancelación oficial de vuelos del grupo.',
            'Equipo de Trabajo: no se cobra penalidad por emergencia operacional grave declarada por la empresa, cierre vial oficial o incapacidad médica del líder o facilitador indispensable.',
            'Si la incapacidad afecta a menos del 30 % de los asistentes de un Equipo de Trabajo, el evento se mantiene vigente y la empresa puede reemplazar participantes.',
            'Pasadía: no se cobra penalidad por incapacidad médica de urgencias del organizador o de un miembro del núcleo familiar ocurrida dentro de las 24 horas previas, o por alertas climáticas extremas oficiales que impidan el acceso al municipio.',
            'Las lluvias habituales de la región y la congestión vehicular normal no constituyen fuerza mayor.',
            'Para validar la excepción se debe enviar el soporte oficial en un plazo máximo de 48 horas. Una vez validado, el anticipo se convierte en un Bono de Reprogramación válido por 180 días calendario, sujeto a disponibilidad y ajuste de temporada.',
          ],
        },
        {
          titulo: 'Requisitos legales de ingreso',
          puntos: [
            'Todo huésped, nacional o extranjero, adulto o menor, debe presentar su documento de identidad físico original al ingreso y haber enviado copia previamente con la planilla.',
            'Se aceptan Cédula de Ciudadanía, Tarjeta de Identidad, Registro Civil, Pasaporte o Cédula de Extranjería.',
            'Los menores deben ingresar acompañados de al menos uno de sus padres. Si viajan con un adulto distinto, se requiere autorización escrita autenticada por los padres y copia de sus documentos.',
          ],
        },
      ],
    },
    {
      id: 'reglamento',
      titulo: 'Reglamento interno',
      corto: 'Reglamento interno',
      intro: 'Estas normas buscan garantizar la seguridad, higiene, tranquilidad y buen estado del segundo piso para todos los huéspedes.',
      secciones: [
        {
          titulo: 'Mascotas',
          puntos: [
            'No se admiten mascotas debido a la distribución y características del segundo piso.',
            'La prohibición busca garantizar la seguridad, higiene y bienestar tanto de los huéspedes como de los animales.',
          ],
        },
        {
          titulo: 'Ruido y eventos',
          puntos: [
            'La música debe mantenerse moderada durante el día y baja hasta las 10:00 p.m.',
            'A partir de las 10:00 p.m. rige silencio nocturno en respeto al vecindario.',
            'Las reuniones sociales o celebraciones diurnas solo están contempladas bajo la modalidad de Pasadía.',
            'Las jornadas corporativas solo están contempladas bajo la modalidad de Equipos de Trabajo.',
            'Los eventos se realizan dentro de los horarios pactados.',
          ],
        },
        {
          titulo: 'Espacios libres de humo',
          parrafos: [
            'Está estrictamente prohibido fumar o vapear dentro de las habitaciones, baños, cocina, mezanine y demás áreas interiores.',
          ],
        },
        {
          titulo: 'Protección de niñas, niños y adolescentes',
          puntos: [
            'El establecimiento rechaza y denuncia cualquier conducta que vulnere los derechos de niñas, niños y adolescentes.',
            'Se adopta estrictamente el código de conducta contra la explotación sexual comercial de niños, niñas y adolescentes.',
          ],
        },
        {
          titulo: 'Disposiciones finales',
          parrafos: [
            'Cualquier situación relacionada con la reserva, estadía o salida que no esté contemplada expresamente en este documento será revisada y concertada de mutuo acuerdo entre el huésped titular y la administración.',
            'Las decisiones se adoptarán en el marco de la legislación turística colombiana vigente.',
          ],
        },
      ],
    },
    {
      id: 'datos',
      titulo: 'Política de tratamiento de datos personales',
      corto: 'Datos personales',
      intro: 'Así cuidamos y usamos tus datos personales, conforme a la Ley 1581 de 2012 y sus decretos reglamentarios.',
      secciones: [
        {
          titulo: 'Responsable',
          parrafos: [
            `${responsable}. Dirección: ${h.direccion}. Correo: ${h.correo}. Teléfonos: ${h.telefonos}.`,
          ],
        },
        {
          titulo: 'Qué datos recogemos',
          puntos: [
            'De identificación: nombre, apellido, tipo y número de documento.',
            'De contacto: correo electrónico, teléfono y país.',
            'De tu reserva: fechas, acompañantes (número y rango de edad) y las observaciones que nos escribas.',
            'No recibimos ni guardamos los datos de tus tarjetas ni cuentas bancarias: los pagos se procesan directamente en Wompi.',
            'Los datos de menores de edad se piden solo para el registro obligatorio de huéspedes y se tratan respetando sus derechos.',
          ],
        },
        {
          titulo: 'Para qué los usamos',
          puntos: [
            'Gestionar tu reserva, tu estadía y tus pagos.',
            'Hacer el registro hotelero y los reportes que exige la ley (por ejemplo, a Migración Colombia para huéspedes extranjeros).',
            'Facturar y cumplir nuestras obligaciones contables y tributarias.',
            'Enviarte correos sobre tu reserva y atender tus peticiones, quejas y reclamos.',
          ],
          parrafos: [
            'No vendemos tus datos ni los usamos para enviarte publicidad sin tu autorización.',
          ],
        },
        {
          titulo: 'Con quién los compartimos',
          parrafos: [
            'Solo con los proveedores que nos ayudan a prestar el servicio (procesamiento de pagos, envío de correos y alojamiento de nuestro sistema), que deben protegerlos, y con las autoridades cuando la ley lo exige.',
          ],
        },
        {
          titulo: 'Tus derechos',
          puntos: [
            'Conocer, actualizar y rectificar tus datos.',
            'Pedir prueba de la autorización que nos diste.',
            'Saber cómo hemos usado tus datos.',
            'Revocar la autorización y pedir que borremos tus datos, cuando no exista un deber legal de conservarlos.',
            'Presentar quejas ante la Superintendencia de Industria y Comercio.',
            'Consultar tus datos de forma gratuita.',
          ],
        },
        {
          titulo: 'Cómo ejercerlos',
          parrafos: [
            `Escríbenos a ${h.correo} con el asunto "Datos personales", tu nombre, tu número de documento y lo que necesitas. Respondemos las consultas en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles, como indica la ley.`,
          ],
        },
        {
          titulo: 'Conservación y seguridad',
          parrafos: [
            'Protegemos tus datos con medidas técnicas y administrativas razonables. Los conservamos mientras dure la relación contigo y hasta 5 años después de tu estadía, o por el tiempo que exijan las normas contables, tributarias y de registro de huéspedes.',
          ],
        },
        {
          titulo: 'Vigencia',
          parrafos: [
            `Esta política rige desde el ${VIGENTE_DESDE}. Si la cambiamos, publicaremos la nueva versión en esta página.`,
          ],
        },
      ],
    },
  ];
}

/** Lo más importante, para mostrar junto a la casilla de aceptación. */
export function puntosClave(deDia: boolean): { icono: 'clock' | 'calendar' | 'moon' | 'users' | 'id'; texto: string }[] {
  return [
    deDia
      ? { icono: 'clock', texto: 'Pasadía y Equipos de Trabajo: horarios según el paquete contratado.' }
      : { icono: 'clock', texto: 'Alojamiento: check-in desde las 3:00 p.m. · check-out hasta las 12:00 m.' },
    deDia
      ? { icono: 'calendar', texto: 'Cancelación con 15 días o más: reembolso del 100 %; entre 7 y 14 días se retiene el 50 %.' }
      : { icono: 'calendar', texto: 'Cancelación con 15 días o más: reembolso del 100 %; con menos de 7 días o No-Show se retiene el 100 %.' },
    { icono: 'moon', texto: 'Silencio nocturno desde las 10:00 p.m. No se fuma ni vapea en áreas interiores.' },
    { icono: 'users', texto: 'Segundo piso: grupos de 8 a 14 personas. Solo ingresan las personas registradas; no hay visitantes.' },
    { icono: 'id', texto: 'Cada huésped presenta documento original; los menores deben viajar con un padre o autorización autenticada.' },
  ];
}
