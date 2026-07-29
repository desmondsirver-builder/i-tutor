export function buildWhatsAppLink(number: string | null, message: string): string | null {
  if (!number) return null;
  const digits = number.replace(/[^\d]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
