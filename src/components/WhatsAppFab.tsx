import { motion } from 'framer-motion'
import { Phone } from 'lucide-react'
import { BIZ } from '../lib/salon'
import { whatsappFor } from '../lib/booking'

/**
 * The bottom-left contact button.
 *
 * `BIZ.whatsapp` is set (her WhatsApp business number), so this is a green
 * WhatsApp deep-link with a pre-filled message — the fastest way for a Peckham
 * customer to reach the salon and send a photo of the style they want. If it is
 * ever set back to null, it degrades to a plain call button.
 */
export default function WhatsAppFab() {
  if (!BIZ.whatsapp) {
    return (
      <motion.a
        href={`tel:${BIZ.phone}`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.1, type: 'spring', stiffness: 240, damping: 18 }}
        className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-5 z-30 flex h-14 items-center gap-2.5 rounded-full bg-plum-900 pl-4 pr-5 text-white shadow-lift transition hover:bg-plum-800 active:scale-95"
        aria-label={`Call ${BIZ.ownerName} on ${BIZ.phonePretty}`}
      >
        <Phone size={18} />
        <span className="hidden text-sm font-semibold sm:block">{BIZ.phonePretty}</span>
      </motion.a>
    )
  }

  return (
    <motion.a
      href={whatsappFor()}
      target="_blank"
      rel="noreferrer noopener"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.1, type: 'spring', stiffness: 240, damping: 18 }}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] left-5 z-30 flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] pl-4 pr-5 text-white shadow-lift transition hover:brightness-110 active:scale-95"
      aria-label={`Message ${BIZ.ownerName} on WhatsApp`}
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden>
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.83 2.41a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.25 8.24z" />
      </svg>
      <span className="hidden text-sm font-semibold sm:block">WhatsApp</span>
    </motion.a>
  )
}
