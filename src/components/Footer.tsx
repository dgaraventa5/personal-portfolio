import { Twitter, Linkedin, Github } from "lucide-react";
import { siteConfig } from "@/data/config";

export const Footer = () => {
  const iconMap: Record<string, any> = {
    Twitter,
    Linkedin,
    Github,
  };

  return (
    <footer className="border-t border-border mt-24">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col items-center gap-6">
          {/* Social Links */}
          <div className="flex items-center gap-6">
            {siteConfig.socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label={link.platform}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} {siteConfig.name}</p>
            <p className="mt-1">Built with ☕ and curiosity</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
