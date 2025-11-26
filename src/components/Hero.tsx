import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/config";
import headshot from "@/assets/headshot.jpeg";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="w-full h-full grid lg:grid-cols-2">
        {/* LEFT SIDE - Typography & Content */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-24 lg:py-0 relative bg-background"
        >
          {/* Geometric accent shapes */}
          <div className="absolute top-20 left-12 w-32 h-32 border-4 border-accent/20" />
          <div className="absolute bottom-32 right-16 w-24 h-24 border-4 border-primary/20 rotate-45" />
          
          <div className="relative z-10 max-w-2xl">
            {/* Small label */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="inline-block mb-8"
            >
              <span className="font-mono text-xs tracking-wider uppercase text-accent border-l-2 border-accent pl-3">
                Marketing × Growth × Web3
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-8 leading-[0.9]"
            >
              <span className="gradient-text">{siteConfig.name}</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-xl sm:text-2xl text-muted-foreground font-light leading-relaxed mb-12"
            >
              {siteConfig.tagline}
            </motion.p>

            {/* CTA accent */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex items-center gap-3 group cursor-pointer"
              onClick={() => document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="text-sm font-mono text-foreground group-hover:text-accent transition-colors">
                Explore my work
              </span>
              <ArrowRight className="h-4 w-4 text-accent group-hover:translate-x-1 transition-transform" />
            </motion.div>

            {/* Decorative line element */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-16 h-1 w-32 bg-accent origin-left"
            />
          </div>
        </motion.div>

        {/* RIGHT SIDE - Headshot */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="relative bg-secondary/30 flex items-center justify-center overflow-hidden"
        >
          {/* Large geometric background elements */}
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 border-4 border-accent/10"
            animate={{ rotate: [0, 90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-80 h-80 border-4 border-primary/10 rotate-45"
            animate={{ rotate: [45, 135, 45] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />

          {/* Headshot container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative z-10 p-8"
          >
            {/* Frame accent */}
            <div className="absolute -inset-6 border-2 border-accent/30" />
            <div className="absolute -inset-3 border border-primary/20" />
            
            {/* Image */}
            <div className="relative overflow-hidden">
              <motion.img
                src={headshot}
                alt={siteConfig.name}
                className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Gradient overlay on bottom */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/80 to-transparent" />
            </div>

            {/* Floating accent square */}
            <motion.div
              className="absolute -bottom-4 -right-4 w-16 h-16 bg-accent"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};
