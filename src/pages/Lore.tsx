import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { TimelineEvent } from "@/components/TimelineEvent";
import { getEventsByYear } from "@/data/timeline";
import { SEO } from "@/components/SEO";

const Lore = () => {
  const eventsByYear = getEventsByYear();

  return (
    <div className="min-h-screen">
      <SEO 
        title="Lore"
        description="The Story So Far - A timeline of my journey."
        openGraph={{
          title: "Lore | Dom Garaventa",
          description: "The Story So Far - A timeline of my journey.",
          url: "https://domgaraventa.com/lore",
        }}
      />
      <Navigation />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 max-w-3xl"
          >
            <h1 className="text-5xl lg:text-6xl font-sans font-semibold mb-6">
              The Story So Far
            </h1>
            <p className="text-xl text-muted-foreground">
              A timeline of the journey - the roles, the pivots, the lessons, and the moments that
              shaped everything. Still writing this story, one chapter at a time.
            </p>
          </motion.div>

          <div className="max-w-4xl">
            {eventsByYear.map(({ year, events }) => (
              <div key={year} className="mb-16 last:mb-0">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="mb-8"
                >
                  <h2 className="text-4xl font-sans font-semibold text-muted-foreground/50">
                    {year}
                  </h2>
                </motion.div>
                
                <div>
                  {events.map((event, index) => (
                    <TimelineEvent key={event.id} event={event} index={index} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Lore;
