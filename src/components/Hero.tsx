import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/data/config";
import headshot from "@/assets/headshot.jpeg";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center relative px-6 sm:px-12 lg:px-16 xl:px-24 py-24">
      <div className="w-full max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="grid grid-cols-1 gap-12 items-end">
          {/* Text Content */}
          <div className="max-w-4xl">
            {/* Large Description */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight mb-12 text-foreground"
            >
              {siteConfig.tagline}
            </motion.h1>

            {/* Roles and Experience */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="flex flex-wrap items-center gap-2 text-lg sm:text-xl text-muted-foreground"
            >
              <span className="font-medium text-foreground">Marketing Strategist</span>
              <span className="text-muted-foreground/40">and</span>
              <span className="font-medium text-foreground">Growth Lead</span>
              <span className="text-muted-foreground/60">,</span>
              <span>building at the intersection of Web3 and traditional marketing</span>
            </motion.div>
          </div>

          {/* Headshot - Bottom Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex justify-end"
          >
            <div className="relative w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[28rem] overflow-hidden">
              <img
                src={headshot}
                alt={siteConfig.name}
                className="w-full h-full object-cover object-top"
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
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
