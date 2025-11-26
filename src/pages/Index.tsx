import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";
import { BlogPostCard } from "@/components/BlogPostCard";
import { siteConfig } from "@/data/config";
import { featuredProjects } from "@/data/projects";
import { featuredPosts } from "@/data/posts";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <Hero />

      {/* About Snippet */}
      <section id="about-section" className="py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <p className="text-xl lg:text-2xl text-muted-foreground mb-8 leading-relaxed">
              I'm a marketing and growth professional who loves solving hard problems at the
              intersection of strategy, data, and creativity. Currently exploring the wild world of
              web3 while building{" "}
              <Link to="/portfolio/friday" className="text-accent hover:underline">
                Friday
              </Link>
              .
            </p>
            <Link to="/lore">
              <Button variant="outline" className="group">
                Learn more about me
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl font-serif font-semibold"
            >
              Featured Work
            </motion.h2>
            <Link to="/portfolio">
              <Button variant="ghost" className="group hidden sm:flex">
                View all projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/portfolio">
              <Button variant="ghost" className="group">
                View all projects
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-12">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-5xl font-serif font-semibold"
            >
              Latest Posts
            </motion.h2>
            <Link to="/blog">
              <Button variant="ghost" className="group hidden sm:flex">
                Read all posts
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="space-y-6">
            {featuredPosts.map((post, index) => (
              <BlogPostCard key={post.id} post={post} index={index} />
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/blog">
              <Button variant="ghost" className="group">
                Read all posts
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
