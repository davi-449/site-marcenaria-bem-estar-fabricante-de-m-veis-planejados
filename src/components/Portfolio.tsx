import { motion } from "framer-motion"

const projects = [
  {
    title: "Cozinha Gourmet",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1556912170-45321171fdfc?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Dormitório Master",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Home Office Moderno",
    category: "Comercial",
    image: "https://images.unsplash.com/photo-1518455027359-f3f816b1a22a?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Banheiro Spa",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Painel para Sala",
    category: "Residencial",
    image: "https://images.unsplash.com/photo-1593060613105-492751790407?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Área Gourmet",
    category: "Lazer",
    image: "https://images.unsplash.com/photo-1534073828943-f801091bb18c?auto=format&fit=crop&q=80&w=1000",
  },
]

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
          >
            Nosso Portfólio
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight"
          >
            Inspirações que ganharam vida
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] bg-white shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-white/70 text-sm font-medium mb-1">{project.category}</span>
                <h3 className="text-white text-2xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://wa.me/5511948877848"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary font-bold text-lg hover:underline underline-offset-8"
          >
            Ver mais projetos no Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
