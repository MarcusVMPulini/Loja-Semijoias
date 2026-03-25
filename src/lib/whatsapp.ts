import { WHATSAPP_NUMBER } from '../config'

export function whatsappUrl(text: string): string {
  const encoded = encodeURIComponent(text)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}
