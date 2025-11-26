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
        <Card className="group overflow-hidden hover-lift border border-border bg-card p-0">
          <div className="aspect-video bg-muted overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
              <span className="text-muted-foreground text-sm">Project Image</span>
            </div>
          </div>
          
          <div className="p-6">
            <h3 className="text-2xl font-serif font-semibold mb-3 group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            
            <p className="text-muted-foreground mb-4 line-clamp-2">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{project.date}</span>
              <div className="flex items-center gap-1 text-accent group-hover:gap-2 transition-all">
                <span>View project</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
