import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Como funciona o processo de orçamento?",
    answer: "Você entra em contato conosco via WhatsApp. Agendamos uma visita para tirar as medidas do seu espaço e entender suas necessidades. Em seguida, desenvolvemos o projeto 3D e o orçamento detalhado.",
  },
  {
    question: "Qual o prazo médio de entrega?",
    answer: "Nosso prazo médio varia entre 30 a 45 dias úteis após a aprovação do projeto final, dependendo da complexidade e do volume de móveis.",
  },
  {
    question: "Vocês fazem projetos em 3D?",
    answer: "Sim! Todos os nossos clientes recebem a visualização 3D do projeto antes da fabricação para garantir que cada detalhe esteja conforme o desejado.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: "Trabalhamos com entrada + parcelamento facilitado no cartão de crédito, boleto bancário (sob consulta) e descontos especiais para pagamento à vista via PIX.",
  },
  {
    question: "Atendem apenas em Diadema?",
    answer: "Atendemos Diadema, São Bernardo do Campo, Santo André, São Caetano do Sul e toda a região metropolitana de São Paulo.",
  },
]

const FAQ = () => {
  return (
    <section id="faq" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold uppercase tracking-[0.2em] text-sm mb-4 block"
          >
            Dúvidas Frequentes
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight"
          >
            Tire suas dúvidas antes de começar seu projeto
          </motion.h2>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-[2rem] p-8 md:p-12 shadow-sm border border-zinc-100">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-zinc-100">
                <AccordionTrigger className="text-left text-lg font-bold text-zinc-900 hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-zinc-600 text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

export default FAQ
