import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Resume = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div>
              <h1 className="text-5xl lg:text-6xl font-serif font-semibold mb-3">
                Resume
              </h1>
              <p className="text-sm text-muted-foreground">
                Last updated: June 2024
              </p>
            </div>
            <Button className="group">
              <Download className="mr-2 h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              Download PDF
            </Button>
          </motion.div>

          <Card className="border border-border bg-card p-8">
            <div className="aspect-[8.5/11] bg-muted/30 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  PDF Resume Viewer
                </p>
                <p className="text-sm text-muted-foreground">
                  Upload your resume PDF to display it here
                </p>
              </div>
            </div>
          </Card>

          <div className="text-center mt-8">
            <Button variant="outline" className="group">
              <Download className="mr-2 h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              Download PDF
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
