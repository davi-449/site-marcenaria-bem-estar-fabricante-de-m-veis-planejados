import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/5511948877848"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/30 flex items-center justify-center group"
    >
      <div className="absolute right-full mr-4 bg-white text-zinc-900 px-4 py-2 rounded-xl text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-zinc-100">
        Solicitar Orçamento no WhatsApp
      </div>
      <MessageCircle size={32} />
    </motion.a>
  )
}

export default WhatsAppButton
