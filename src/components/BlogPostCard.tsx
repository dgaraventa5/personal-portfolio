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
          <Card className="group overflow-hidden hover-lift border border-border bg-card">
            <div className="grid md:grid-cols-2 gap-6 p-6">
              <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Cover Image</span>
                </div>
              </div>
              
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl lg:text-3xl font-serif font-semibold mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                  <span>{formatDate(post.date)}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{post.readTime} min read</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-1 text-accent group-hover:gap-2 transition-all">
                  <span>Read article</span>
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
        <Card className="group hover-lift border border-border bg-card p-6">
          <h3 className="text-xl lg:text-2xl font-serif font-semibold mb-3 group-hover:text-accent transition-colors">
            {post.title}
          </h3>
          
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            <span>{formatDate(post.date)}</span>
            <span>•</span>
            <span className="capitalize">{post.category === "friday" ? "Friday" : post.category}</span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
          
          <p className="text-muted-foreground mb-4 line-clamp-2">
            {post.excerpt}
          </p>
          
          <div className="flex items-center gap-1 text-accent group-hover:gap-2 transition-all">
            <span>Read more</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </Card>
      </Link>
    </motion.div>
  );
};
