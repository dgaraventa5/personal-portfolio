import { motion } from "framer-motion";
import { siteConfig } from "@/data/config";
import { ArrowRight } from "lucide-react";
import domHeadshot from "@/assets/dom-headshot.jpg";
export const Hero = () => {
  return <section className="min-h-screen flex items-center px-6 py-24 border-b border-border">
      <div className="container mx-auto">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.5
      }} className="max-w-4xl">
          {/* Role/Tag - Super Swiss */}
          <div className="mb-8 flex items-center gap-4">
            <div className="w-12 h-1 bg-accent"></div>
            <span className="font-mono uppercase tracking-widest text-sm text-accent font-bold">
              Growth | Marketing | Strategy          
            </span>
          </div>

          {/* Massive Name */}
          <h1 className="text-6xl sm:text-8xl font-bold tracking-tighter mb-12 text-foreground leading-[0.9]">
            {siteConfig.name.toUpperCase()}
            <span className="text-accent">.</span>
          </h1>

          {/* Introduction */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-start">
            {/* Headshot */}
            <div className="flex-shrink-0">
              <img 
                src={domHeadshot} 
                alt="Dom Garaventa headshot" 
                className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full object-cover border-2 border-border"
              />
            </div>
            
            {/* Bio Text */}
            <div className="border-l-2 border-border pl-8 md:pl-12">
              <div className="space-y-8 text-xl md:text-2xl font-medium leading-tight text-muted-foreground max-w-2xl">
                <p className="text-foreground">
                  {siteConfig.tagline}
                </p>
                <p>
                  I've spent the last decade crafting go-to-market strategies, scaling user acquisition, 
                  and bridging the gap between Web3 innovation and mainstream adoption.
                </p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-6 mt-16 md:pl-52 lg:pl-60">
            <a href="/portfolio" className="group flex items-center gap-3 text-lg font-bold uppercase tracking-widest hover:text-accent transition-colors">
              View Work
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/blog" className="group flex items-center gap-3 text-lg font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">
              Read Writing
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>;
};