import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { SEO } from "@/components/SEO";

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  // Simple markdown-to-HTML converter for basic formatting
  const renderContent = (markdown: string) => {
    return markdown.split('\n').map((line, index) => {
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-3xl font-sans font-semibold mt-12 mb-6">{line.slice(3)}</h2>;
      }
      if (line.trim() === '') {
        return <div key={index} className="h-4" />;
      }
      return <p key={index} className="text-lg leading-relaxed mb-6 text-muted-foreground">{line}</p>;
    });
  };

  return (
    <div className="min-h-screen">
      <SEO 
        title={project.title}
        description={project.description}
        openGraph={{
          title: project.title,
          description: project.description,
          url: `https://domgaraventa.com/portfolio/${project.id}`,
        }}
        schema={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "name": project.title,
          "description": project.description,
          "datePublished": project.date
        }}
      />
      <Navigation />
      
      <main className="pt-32 pb-24">
        <article className="container mx-auto px-4 sm:px-6">
          <Link to="/portfolio">
            <Button variant="ghost" className="mb-8 group">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to portfolio
            </Button>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <div className="aspect-video bg-muted rounded-xl overflow-hidden mb-12">
              <div className="w-full h-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                <span className="text-muted-foreground">Project Image</span>
              </div>
            </div>

            <h1 className="text-4xl lg:text-5xl font-sans font-semibold mb-6">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-border">
              <span className="text-muted-foreground">{project.date}</span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
                >
                  {tag}
                </span>
              ))}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-accent hover:underline ml-auto"
                >
                  <span>Visit project</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="article-content">
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                {project.description}
              </p>

              {project.longDescription && renderContent(project.longDescription)}
            </div>

            <div className="mt-16 pt-8 border-t border-border">
              <Link to="/portfolio">
                <Button variant="outline" className="group">
                  <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Back to portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetail;
