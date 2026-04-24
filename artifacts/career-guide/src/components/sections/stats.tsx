import { motion } from "framer-motion";
import { BarChart3, Compass, Download, Search, BookCheck, Trophy, Sparkles, Rocket, Crown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useStats } from "@/hooks/use-profile";

const BADGES = [
  { threshold: 1, label: "First Step", icon: Sparkles, hint: "Take your first action" },
  { threshold: 5, label: "Explorer", icon: Compass, hint: "5 actions" },
  { threshold: 10, label: "Future Leader", icon: Trophy, hint: "10 actions" },
  { threshold: 20, label: "Career Master", icon: Rocket, hint: "20 actions" },
  { threshold: 35, label: "Pathfinder", icon: Crown, hint: "35 actions" },
] as const;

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

          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-4 h-4 text-secondary" />
              <h3 className="text-sm font-bold uppercase tracking-wider">Achievements</h3>
              <span className="ml-auto text-xs text-muted-foreground">
                {stats.actions} total actions
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {BADGES.map((badge) => {
                const earned = stats.actions >= badge.threshold;
                return (
                  <div
                    key={badge.label}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs transition-colors ${
                      earned
                        ? "bg-secondary/10 border-secondary/30 text-foreground"
                        : "bg-muted/30 border-border/40 text-muted-foreground"
                    }`}
                  >
                    <badge.icon
                      className={`w-4 h-4 flex-shrink-0 ${
                        earned ? "text-secondary" : "text-muted-foreground/50"
                      }`}
                    />
                    <div className="min-w-0">
                      <div className={`font-bold truncate ${earned ? "" : "opacity-60"}`}>
                        {badge.label}
                      </div>
                      <div className="text-[10px] opacity-70 truncate">{badge.hint}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
