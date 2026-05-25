import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Ana Silva",
    text: "Excelente trabalho! Os móveis ficaram perfeitos, superaram minhas expectativas. O acabamento é impecável.",
    rating: 5,
  },
  {
    name: "Roberto Oliveira",
    text: "Prazos cumpridos rigorosamente. A equipe é muito profissional e cuidadosa na montagem. Recomendo!",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    text: "Fiz minha cozinha com eles e ficou maravilhosa. O design é moderno e funcional. Muito obrigada!",
    rating: 5,
  },
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/3">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
            >
              Social Proof
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight mb-6"
            >
              O que nossos clientes dizem
            </motion.h2>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-secondary p-4 rounded-2xl border border-zinc-100">
                <div className="text-3xl font-bold text-zinc-900">5.0</div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className="fill-primary text-primary" />
                  ))}
                </div>
              </div>
              <p className="text-zinc-600 font-medium">
                Média baseada em <br /> 45 avaliações no Google.
              </p>
            </div>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-900 font-bold hover:text-primary transition-colors flex items-center gap-2"
            >
              Ver todas as avaliações
            </a>
          </div>

          <div className="lg:w-2/3 grid md:grid-cols-2 gap-6 relative">
            <Quote className="absolute -top-12 -right-8 w-24 h-24 text-zinc-100 -z-10" />
            
            {testimonials.map((t, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-[2rem] bg-secondary/30 border border-zinc-100"
              >
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-zinc-700 italic mb-6 leading-relaxed">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-zinc-200 flex items-center justify-center font-bold text-zinc-600">
                    {t.name[0]}
                  </div>
                  <span className="font-bold text-zinc-900">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
