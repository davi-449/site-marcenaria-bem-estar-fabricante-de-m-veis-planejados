import { motion } from "framer-motion"
import { ArrowRight, Star } from "lucide-react"

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-[#FAFAFA]">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-2 bg-secondary w-fit px-4 py-1.5 rounded-full border border-zinc-200">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={14} className="fill-primary text-primary" />
              ))}
            </div>
            <span className="text-xs font-bold text-zinc-700 uppercase tracking-widest">
              5.0 (45+ avaliações no Google)
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-zinc-950 leading-[1.1]">
            Transforme seu espaço em um santuário de <span className="text-primary italic">bem-estar.</span>
          </h1>

          <p className="text-xl text-zinc-600 max-w-lg leading-relaxed">
            Móveis planejados de alto padrão com fabricação própria em Diadema. Design exclusivo que une funcionalidade e elegância para sua casa ou escritório.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a
              href="https://wa.me/5511948877848"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-primary text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
            >
              Solicitar Orçamento
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="bg-white border border-zinc-200 text-zinc-900 px-8 py-4 rounded-full text-lg font-semibold flex items-center justify-center hover:bg-zinc-50 transition-all"
            >
              Ver Galeria
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1556912170-45321171fdfc?auto=format&fit=crop&q=80&w=2070"
              alt="Cozinha Planejada Minimalista"
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/20"
            >
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-1">Destaque do Mês</p>
              <h3 className="text-xl font-bold text-zinc-900">Cozinha Minimalista em Carvalho</h3>
              <p className="text-sm text-zinc-600">Projeto executado em Diadema - SP</p>
            </motion.div>
          </div>

          {/* Abstract background shapes */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-secondary rounded-full blur-2xl -z-10 border border-zinc-200"></div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
