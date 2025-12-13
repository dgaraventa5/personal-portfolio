import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { TimelineEvent as TimelineEventType } from "@/types";
import { timelineTypes } from "@/data/categories";
import { Card } from "@/components/ui/card";

interface TimelineEventProps {
  event: TimelineEventType;
  index: number;
}

export const TimelineEvent = ({ event, index }: TimelineEventProps) => {
  const eventType = timelineTypes.find((t) => t.id === event.type);
  const monthName = event.month
    ? new Date(event.year, event.month - 1).toLocaleDateString("en-US", { month: "long" })
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative pl-8 pb-12 last:pb-0"
    >
      {/* Timeline dot */}
      <div
        className="absolute left-0 top-0 w-4 h-4 rounded-full border-4 border-background"
        style={{ backgroundColor: eventType?.color }}
      />
      
      {/* Connecting line */}
      <div className="absolute left-[7px] top-4 bottom-0 w-0.5 bg-border" />

      <Card className="border border-border bg-card p-6 hover-lift">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-2"
              style={{
                backgroundColor: `${eventType?.color}20`,
                color: eventType?.color,
              }}
            >
              {eventType?.label}
            </span>
            <p className="text-sm text-muted-foreground">
              {monthName && `${monthName} `}{event.year}
            </p>
          </div>
        </div>

        <h3 className="text-xl font-sans font-semibold mb-3">{event.title}</h3>
        
        <p className="text-muted-foreground mb-4 whitespace-pre-line">{event.description}</p>

        {event.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {event.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {event.links && event.links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {event.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-accent hover:underline"
              >
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  );
};
