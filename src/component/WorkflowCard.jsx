import { CheckCircle2 } from "lucide-react"; 
import { motion } from "framer-motion";

export default function WorkflowCard({item, index}) {
    return (
        <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: index * 0.1 }}
        className="flex gap-4">
            <div className="flex shrink-0 h-10 w-10 p-2 text-green-700">
                <CheckCircle2/>
            </div>
            
            <div className="mb-8">
                <h3 className="mt-1 mb-2 text-xl font-medium tracking-tight text-white">
                    {item.title}
                </h3>
                <p className="text-md text-neutral-500 leading-relaxed">
                    {item.description}
                </p>
            </div>
        </motion.div>
    )
}