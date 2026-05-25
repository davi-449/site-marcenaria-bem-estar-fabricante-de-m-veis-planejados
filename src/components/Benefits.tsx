import { motion } from "framer-motion"
import { Hammer, Ruler, Clock, ShieldCheck } from "lucide-react"

const benefits = [
  {
    icon: <Hammer className="w-8 h-8" />,
    title: "Fabricação Própria",
    description: "Controle total da qualidade, desde a escolha da madeira até o acabamento final em nossa marcenaria.",
  },
  {
    icon: <Ruler className="w-8 h-8" />,
    title: "Design Sob Medida",
    description: "Projetos 100% personalizados para aproveitar cada centímetro do seu espaço com elegância.",
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Entrega no Prazo",
    description: "Respeitamos seu tempo. Planejamento rigoroso para garantir que sua obra termine quando prometido.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Garantia & Suporte",
    description: "Assistência técnica dedicada e garantia estrutural em todos os nossos móveis planejados.",
  },
]

const Benefits = () => {
  return (
    <section id="benefits" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
          >
            Excelência em cada detalhe
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight"
          >
            Por que escolher a Marcenaria Bem Estar para o seu projeto?
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-[2rem] bg-secondary/50 border border-zinc-100 hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-300 group"
            >
              <div className="mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">{benefit.title}</h3>
              <p className="text-zinc-600 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
