import { motion } from "framer-motion";
import { BarChart3, Compass, Download, Search, BookCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useStats } from "@/hooks/use-profile";

export function Stats() {
  const stats = useStats();

  const tiles = [
    {
      label: "Careers explored",
      value: stats.careersExplored.length,
      icon: Compass,
    },
    {
      label: "Guides downloaded",
      value: stats.guidesDownloaded.length,
      icon: Download,
    },
    {
      label: "University searches",
      value: stats.recommendationsRun,
      icon: Search,
    },
    {
      label: "Lessons completed",
      value: stats.lessonsCompleted,
      icon: BookCheck,
    },
  ];

  return (
    <section id="stats" className="py-12 md:py-16 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="bg-primary/10 text-primary p-3 rounded-xl">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Your Journey</h2>
              <p className="text-sm text-muted-foreground">
                Every step counts. Keep exploring.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {tiles.map((tile, idx) => (
              <Card key={tile.label} className="border-border/50">
                <CardContent className="p-4 md:p-5">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <tile.icon className="w-5 h-5 text-primary mb-3" />
                    <div className="text-3xl font-bold tracking-tight">
                      {tile.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 uppercase tracking-wider font-medium">
                      {tile.label}
                    </div>
                  </motion.div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between flex-wrap gap-2 text-xs text-muted-foreground">
            <span>Total actions on this device: {stats.actions}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
