import { useState } from "react";
import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { projects, getProjectsByCategory } from "@/data/projects";
import { projectCategories } from "@/data/categories";
import { SEO } from "@/components/SEO";

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredProjects = getProjectsByCategory(activeCategory);

  return (
    <div className="min-h-screen">
      <SEO 
        title="Portfolio"
        description="A collection of projects spanning marketing, growth, web3, and side projects."
        openGraph={{
          title: "Portfolio | Dom Garaventa",
          description: "A collection of projects spanning marketing, growth, web3, and side projects.",
          url: "https://domgaraventa.com/portfolio",
        }}
      />
      <Navigation />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-5xl lg:text-6xl font-sans font-semibold mb-6">
              Portfolio
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              A collection of projects spanning marketing, growth, web3, and side projects.
              Each represents a challenge solved, a lesson learned, or an experiment worth sharing.
            </p>
          </motion.div>

          <CategoryFilter
            categories={projectCategories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found in this category.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
