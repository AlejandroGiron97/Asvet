import { imagen } from '../config/imagenes';
import { Sede, SedeId } from '../models/sede';

// Si cambia un dato, actualizar también los datos estructurados de index.html (el E2E lo comprueba).
export const SEDES: readonly Sede[] = [
  {
    id: 'manizales',
    nombre: 'Manizales',
    direccion: 'Cra 25A # 53A-66, Barrio la Arboleda',
    whatsapp: '573117771849',
    celular: { numero: '3117771849', texto: '311 777 1849' },
    fijo: { numero: '6068886533', texto: '(606) 888 6533' },
    foto: imagen('sede_manizales.webp'),
    mapa: imagen('maps_manizales.webp'),
    mapsUrl: 'https://www.google.com/maps/search/Cra+25A+%2353A-66+Manizales+Colombia'
  },
  {
    id: 'pereira',
    nombre: 'Pereira',
    direccion: 'Cra 12B # 08-48, Barrio los Rosales',
    whatsapp: '573007493929',
    celular: { numero: '3007493929', texto: '300 749 3929' },
    fijo: { numero: '6063147471', texto: '(606) 314 7471' },
    foto: imagen('sede_pereira.webp'),
    fotoClase: 'object-[center_35%]',
    mapa: imagen('maps_pereira.webp'),
    mapsUrl: 'https://www.google.com/maps/place/Asvet+Cl%C3%ADnica+Veterinaria/@4.8105666,-75.6978202,16z/data=!4m10!1m2!2m1!1sCra+12B+%23+08-48,+Barrio+los+Rosales+pereira!3m6!1s0x8e38870032c3c381:0x9ae9e1964c056db2!8m2!3d4.808318!4d-75.6859568!15sCitDcmEgMTJCICMgMDgtNDgsIEJhcnJpbyBsb3MgUm9zYWxlcyBwZXJlaXJhWioiKGNyYSAxMmIgMDggNDggYmFycmlvIGxvcyByb3NhbGVzIHBlcmVpcmGSAR5lbWVyZ2VuY3lfdmV0ZXJpbmFyaWFuX3NlcnZpY2WaASNDaFpEU1VoTk1HOW5TMFZKUTBGblNVTmZiVXRVWDFSbkVBReABAPoBBAgAED8!16s%2Fg%2F11y9rt0lsr?hl=es-US&entry=ttu&g_ep=EgoyMDI2MDQyMi4wIKXMDSoASAFQAw%3D%3D'
  }
];

/** Línea que recibe las PQR y las hojas de vida. */
export const WHATSAPP_PRINCIPAL = SEDES[0].whatsapp;

export const esSedeId = (valor: string | null): valor is SedeId => SEDES.some(sede => sede.id === valor);
