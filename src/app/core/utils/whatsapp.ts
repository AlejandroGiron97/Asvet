const WHATSAPP_URL = 'https://wa.me';

export function urlWhatsApp(telefono: string, mensaje: string): string {
  return `${WHATSAPP_URL}/${telefono}?text=${encodeURIComponent(mensaje)}`;
}
