import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function PricingCard({card, index}) {
  
  return (
    <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 1, delay: index * 0.1 }}
    className="flex flex-col border border-neutral-700 rounded-xl p-5 text-white w-[320px] hover:border-orange-500/50 transition-colors duration-300">
      <p className="text-4xl mb-8">
        {card.title}
        {card.title === "Pro" && (
          <span className="bg-gradient-to-r from-orange-500 to-red-400 text-transparent bg-clip-text text-xl mb-4 ml-2">
            (Most Popular)
          </span>
        )}
      </p>
      <p className="mb-8">
        <span className="text-5xl mt-6 mr-2 font-bold">{card.price}</span>
        <span className="text-neutral-400 tracking-tight">/Month</span>
      </p>
      
      <ul className="mb-10">
        {card.features.map((feature, index) => (
          <li key={index} className="mt-6 flex items-center gap-2">
            <CheckCircle2 className="text-orange-500 w-5 h-5" />
            <span className="text-neutral-300">{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href="/subscribe"
        aria-label="Subscribe"
        className="inline-flex justify-center items-center text-center w-full h-12 p-5 mt-auto tracking-tight text-xl hover:bg-orange-900 border border-orange-900 rounded-lg transition duration-200"
      >
        Subscribe
      </a>
    </motion.div>
  );
}
