import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-4"
      >
        <h1 className="text-8xl lg:text-9xl font-serif font-bold mb-4 gradient-text">
          404
        </h1>
        <p className="text-2xl lg:text-3xl mb-2 text-foreground">Page not found</p>
        <p className="text-lg text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="group">
            <Home className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
            Back to home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
