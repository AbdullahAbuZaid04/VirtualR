import { motion } from "framer-motion";

export default function FeatureCard({feature, index}) {
  return (
    <motion.div 
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="text-white flex items-start gap-4 w-[350px] p-2">
      <div className="flex shrink-0 h-10 w-10 p-2 bg-neutral-900 text-orange-700 justify-center items-center rounded-full border border-neutral-700">
        {feature.icon}
      </div>
      
      <div>
        <h3 className="mt-1 mb-2 text-xl font-medium tracking-tight">
          {feature.text}
        </h3>
        <p className="text-md text-neutral-500 leading-relaxed">
          {feature.description}
        </p>
      </div>
    </motion.div>
  )
}
