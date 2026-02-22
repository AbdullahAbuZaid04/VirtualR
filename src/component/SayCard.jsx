import { motion } from "framer-motion";

export default function SayCard({ card, index }) {
  return (
    <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: index * 0.1 }}
    className="flex flex-col gap-8 p-6 text-neutral-400 border border-neutral-800 rounded-xl bg-neutral-900/20">
      <p>{card.text}</p>

      <div className="flex items-center gap-4">
        <img
          src={card.image}
          alt={card.user}
          className="w-12 h-12 rounded-full border border-neutral-700 object-cover"
        />
        <div>
          <h6 className="text-white font-medium">{card.user}</h6>
          <span className="text-neutral-600 text-sm italic">{card.company}</span>
        </div>
      </div>
    </motion.div>
  )
}
