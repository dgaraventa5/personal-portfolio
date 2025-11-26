import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/config";
import headshot from "@/assets/headshot.jpeg";
import mathBackground from "@/assets/plus2times2.jpeg";

// Animated floating geometric shapes
const FloatingShape = ({ delay = 0, duration = 20, size = 100, className = "" }) => (
  <motion.div
    className={`absolute ${className}`}
    initial={{ opacity: 0 }}
    animate={{
      opacity: [0.1, 0.3, 0.1],
      y: [0, -30, 0],
      rotate: [0, 180, 360],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
    style={{ width: size, height: size }}
  >
    <div className="w-full h-full border-2 border-accent/20 rounded-lg backdrop-blur-sm" />
  </motion.div>
);

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Mathematical pattern background */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url(${mathBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Animated geometric shapes */}
      <FloatingShape delay={0} duration={25} size={200} className="top-20 left-10 hidden lg:block" />
      <FloatingShape delay={2} duration={30} size={150} className="top-40 right-20 hidden lg:block" />
      <FloatingShape delay={4} duration={20} size={100} className="bottom-32 left-1/4 hidden md:block" />
      <FloatingShape delay={1} duration={28} size={120} className="bottom-20 right-1/3 hidden lg:block" />
      
      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.1, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-6"
            >
              <span className="text-sm font-mono text-accent">Available for opportunities</span>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold mb-6 gradient-text leading-tight">
              {siteConfig.name}
            </h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              {siteConfig.tagline}
            </motion.p>

            {/* Decorative line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100px" }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-accent to-primary mt-8 mx-auto lg:mx-0"
            />
          </motion.div>

          {/* Right side - Headshot with geometric frame */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Animated border frames */}
              <motion.div
                className="absolute -inset-4 border-2 border-accent/30 rounded-2xl"
                animate={{
                  rotate: [0, 5, 0],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -inset-6 border border-primary/20 rounded-2xl"
                animate={{
                  rotate: [0, -5, 0],
                  scale: [1.05, 1, 1.05],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              {/* Main image */}
              <motion.div
                className="relative rounded-2xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={headshot}
                  alt={siteConfig.name}
                  className="w-72 sm:w-96 h-auto object-cover rounded-2xl"
                />
                {/* Gradient overlay on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"
                />
              </motion.div>

              {/* Floating accent dot */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"
                animate={{
                  scale: [1, 1.2, 1],
                  boxShadow: [
                    "0 10px 20px rgba(59, 130, 246, 0.3)",
                    "0 10px 40px rgba(59, 130, 246, 0.5)",
                    "0 10px 20px rgba(59, 130, 246, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};
