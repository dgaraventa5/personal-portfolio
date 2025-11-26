import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Project } from "@/types";
import { Card } from "@/components/ui/card";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export const ProjectCard = ({ project, index = 0 }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/portfolio/${project.id}`}>
        <Card className="group overflow-hidden border border-border bg-card p-0 rounded-none hover:border-accent transition-colors duration-300">
          <div className="aspect-video bg-muted overflow-hidden border-b border-border">
            <div className="w-full h-full bg-secondary flex items-center justify-center">
              <span className="text-muted-foreground text-sm uppercase tracking-widest">Project Image</span>
            </div>
          </div>
          
          <div className="p-8">
            <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors uppercase tracking-tight">
              {project.title}
            </h3>
            
            <p className="text-muted-foreground mb-6 line-clamp-2">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-secondary text-secondary-foreground uppercase tracking-wider border border-border"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground font-mono">{project.date}</span>
              <div className="flex items-center gap-2 text-accent group-hover:translate-x-1 transition-transform">
                <span className="uppercase font-bold text-xs tracking-widest">View Project</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
