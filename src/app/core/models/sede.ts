export type SedeId = 'manizales' | 'pereira';

export interface Telefono {
  numero: string;
  texto: string;
}

export interface Sede {
  id: SedeId;
  nombre: string;
  direccion: string;
  whatsapp: string;
  celular: Telefono;
  fijo: Telefono;
  foto: string;
  /** Clases extra para encuadrar la foto. */
  fotoClase?: string;
  mapa: string;
  mapsUrl: string;
}
