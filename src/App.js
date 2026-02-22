import { useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Menu, X } from 'lucide-react';
import logo from "./assets/logo.webp";
import code from "./assets/code.webp";
import heroVideo1 from "./assets/video1.mp4";
import heroVideo2 from "./assets/video2.mp4";

// Data
import { features, checklistItems, pricingOptions, testimonials, resourcesLinks, platformLinks, communityLinks } from "./constants";

// Components
const FeatureCard = lazy(() => import("./component/FeatureCard"))
const WorkflowCard = lazy(() => import("./component/WorkflowCard"))
const PricingCard = lazy(() => import("./component/PricingCard"))
const SayCard = lazy(() => import("./component/SayCard"))
const FooterLink = lazy(() => import("./component/FooterLink"))

export const Loader = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-orange-500"></div>
  </div>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  },
};


function App() {
  const [show, setShow] = useState(false);

  return (
    <div className="bg-black min-h-screen selection:bg-orange-500/30 overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80 px-10 flex items-center justify-between text-white">
        <div className="flex items-center flex-shrink-0">
          <img src={logo} alt="logo" className="w-10 h-10 mr-2" />
          <span className="text-2xl font-bold tracking-tight">VirtualR</span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex ml-14 gap-12 text-sm">
          {["features", "workflow", "pricing", "testimonials"].map((feature, index) => (
            <li key={index}><a href={`#${feature}`} className="hover:text-orange-500 transition">{feature}</a></li>
          ))}
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex justify-center space-x-6 items-center">
          <a href="/signin" aria-label="Sign In" className="py-2 px-3 border rounded-md hover:bg-white hover:text-black transition">Sign In</a>
          <a href="/signup" aria-label="Create an account" className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md">Create an account</a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex flex-col justify-end">
          <button aria-label="Navigation Menu" onClick={() => setShow(!show)} className="z-50">
            {show ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed right-0 top-0 h-screen z-40 bg-neutral-900/95 backdrop-blur-xl w-full p-12 flex flex-col justify-center items-center lg:hidden transition-transform duration-300 ease-in-out ${show ? "translate-x-0" : "translate-x-full"}`}>
          <ul className="flex flex-col items-center gap-8 mb-10 text-lg">
            {["features", "workflow", "pricing", "testimonials"].map((item) => (
              <li key={item}>
                <a href={`#${item}`} onClick={() => setShow(false)} className="capitalize hover:text-orange-500 transition">{item}</a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-5 w-full items-center">
            <a href="/signin" aria-label="Sign In" className="py-2 px-6  border rounded-md w-40 text-center hover:bg-white hover:text-black transition">Sign In</a>
            <a href="/signup" aria-label="Create an account" className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-6 rounded-md text-center text-white">Create an account</a>
          </div>
        </div>
      </nav>

      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="flex flex-col items-center mt-24 lg:mt-32 px-5 border-b border-neutral-800 pb-20"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide text-white font-bold max-w-4xl leading-tight"
        >
          VirtualR build tools
          <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">
            {" "}for developers
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-10 text-lg text-center text-neutral-500 max-w-4xl leading-relaxed"
        >
          Empower your creativity and bring your VR app ideas to life with our intuitive development tools. Get started today and turn your imagination into immersive reality!
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex justify-center my-10 gap-6"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/start"
            className="bg-gradient-to-r from-orange-500 to-orange-800 py-3 px-4 lg:px-6 rounded-md text-white shadow-lg shadow-orange-500/20"
          >
            Start for free
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
            href="/docs"
            className="py-3 px-6 rounded-md border border-white text-white transition-all"
          >
            Documentation
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex mt-10 justify-center gap-4 flex-wrap"
        >
          {[heroVideo1, heroVideo2].map((video, index) => (
            <motion.video
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              autoPlay loop muted
              className="rounded-lg w-full sm:w-1/2 lg:w-1/3 border border-orange-700 shadow-orange-400/20 mx-2 my-4"
            >
              <source src={video} type="video/mp4" />
            </motion.video>
          ))}
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section id="features" className="mt-20 lg:mt-32 px-5 border-b border-neutral-800 pb-20">
        <h2 className="text-xl text-center font-bold text-orange-500 uppercase tracking-widest">Features</h2>
        <h1 className="text-3xl sm:text-5xl lg:text-6xl text-center font-bold text-white mt-10 tracking-tight">
          Easily build <span className="bg-gradient-to-r from-orange-500 to-red-800 text-transparent bg-clip-text">your code</span>
        </h1>
        <Suspense fallback={<Loader />}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center gap-10 mt-20 lg:mt-32">
            {features.map((feature, index) => (<FeatureCard key={index} feature={feature} index={index} />))}
          </div>
        </Suspense>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="mt-20 lg:mt-32 px-5 border-b border-neutral-800 pb-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center tracking-wide text-white font-bold">
          Accelerate your <span className="bg-gradient-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">coding workflow</span>
        </h2>
        <div className="flex flex-wrap justify-center items-center mt-20">
          <Suspense fallback={<Loader />}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="p-2 w-full lg:w-1/2 flex justify-center">
              <img src={code} alt="coding" className="w-full max-w-xl rounded-lg" />
            </motion.div>
            <div className="pt-12 w-full lg:w-1/2 max-w-lg">
              {checklistItems.map((item, index) => (<WorkflowCard key={index} item={item} index={index} />))}
            </div>
          </Suspense>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="mt-20 lg:mt-32 px-5 border-b border-neutral-800 pb-20">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl text-center text-white mb-12 tracking-wide font-bold">Pricing</h2>
        <Suspense fallback={<Loader />}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center max-w-7xl mx-auto">
            {pricingOptions.map((card, index) => (<PricingCard key={index} card={card} index={index} />))}
          </div>
        </Suspense>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="mt-20 lg:mt-32 px-5 pb-20">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl text-center text-white mb-12 tracking-wide font-bold">Testimonials</h2>
        <Suspense fallback={<Loader />}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center max-w-7xl mx-auto">
            {testimonials.map((card, index) => <SayCard key={index} card={card} index={index} />)}
          </div>
        </Suspense>
      </section>

      {/* Footer */}
      <footer className="mt-20 border-t border-neutral-800 bg-neutral-950/20 py-8">
        <Suspense fallback={<Loader />}>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 max-w-7xl mx-auto px-10 text-white">
            <FooterLink title="Resources" links={resourcesLinks} />
            <FooterLink title="Platform" links={platformLinks} />
            <FooterLink title="Community" links={communityLinks} />
          </div>
        </Suspense>
        <div className="mt-10 border-t border-neutral-900 pt-8 text-center">
          <p className="text-neutral-600 text-sm">© {new Date().getFullYear()} VirtualR. Innovating the VR world.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
