import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { BlogPost } from "@/types";
import { Card } from "@/components/ui/card";

interface BlogPostCardProps {
  post: BlogPost;
  featured?: boolean;
  index?: number;
}

export const BlogPostCard = ({ post, featured = false, index = 0 }: BlogPostCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
      >
        <Link to={`/blog/${post.slug}`}>
          <Card className="group overflow-hidden border border-border bg-card rounded-none hover:border-accent transition-colors duration-300">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="aspect-video bg-muted border-b md:border-b-0 md:border-r border-border">
                <div className="w-full h-full bg-secondary flex items-center justify-center">
                  <span className="text-muted-foreground text-sm uppercase tracking-widest">Cover Image</span>
                </div>
              </div>
              
              <div className="flex flex-col justify-center p-8 md:p-12">
                <h3 className="text-3xl lg:text-4xl font-bold mb-6 group-hover:text-accent transition-colors uppercase tracking-tighter">
                  {post.title}
                </h3>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 font-mono">
                  <span>{formatDate(post.date)}</span>
                  <span>/</span>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readTime} min read</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-8 line-clamp-3 text-lg leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-2 text-accent group-hover:translate-x-1 transition-transform">
                  <span className="uppercase font-bold text-xs tracking-widest">Read Article</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </Card>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Link to={`/blog/${post.slug}`}>
        <Card className="group border border-border bg-card p-8 rounded-none hover:border-accent transition-colors duration-300 h-full flex flex-col">
          <div className="flex-1">
            <h3 className="text-xl lg:text-2xl font-bold mb-4 group-hover:text-accent transition-colors uppercase tracking-tight">
              {post.title}
            </h3>
            
            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-6 font-mono">
              <span>{formatDate(post.date)}</span>
              <span>/</span>
              <span className="uppercase">{post.category === "friday" ? "Friday" : post.category}</span>
              <span>/</span>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{post.readTime} min</span>
              </div>
            </div>
            
            <p className="text-muted-foreground mb-6 line-clamp-3">
              {post.excerpt}
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-accent group-hover:translate-x-1 transition-transform mt-auto">
            <span className="uppercase font-bold text-xs tracking-widest">Read More</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
