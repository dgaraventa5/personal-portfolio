import { motion } from "framer-motion";
import { siteConfig } from "@/data/config";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        {/* Name */}
        <h1 className="text-4xl sm:text-5xl font-serif font-semibold mb-8 text-foreground">
          {siteConfig.name}
        </h1>

        {/* Bio/Introduction */}
        <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I'm a <span className="text-foreground underline decoration-accent/30 underline-offset-4">marketing strategist</span> and{" "}
            <span className="text-foreground underline decoration-accent/30 underline-offset-4">growth lead</span>. 
            {" "}{siteConfig.tagline}
          </p>

          <p>
            I've spent the last decade building go-to-market strategies, scaling user acquisition, 
            and bridging the gap between Web3 innovation and mainstream adoption. I work at the 
            intersection of traditional marketing expertise and emerging crypto ecosystems.
          </p>

          <p>
            You can read my <a href="/blog" className="text-foreground underline decoration-accent underline-offset-4 hover:decoration-accent/60 transition-colors">writing</a>, 
            check out my <a href="/portfolio" className="text-foreground underline decoration-accent underline-offset-4 hover:decoration-accent/60 transition-colors">work</a>, 
            or view my <a href="/resume" className="text-foreground underline decoration-accent underline-offset-4 hover:decoration-accent/60 transition-colors">resume</a>. 
            {" "}<a href={`mailto:${siteConfig.email}`} className="text-foreground underline decoration-accent underline-offset-4 hover:decoration-accent/60 transition-colors">Reach out</a> if you'd like to connect.
          </p>
        </div>
      </motion.div>
    </section>
  );
};
