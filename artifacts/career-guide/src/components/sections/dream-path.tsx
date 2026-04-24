import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Star, GraduationCap, Building2, Coins, Briefcase, MapPin, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CAREERS } from "@/data";
import { trackActivity, useProfile } from "@/hooks/use-profile";

export function DreamPath() {
  const { profile } = useProfile();
  const career = useMemo(
    () => CAREERS.find((c) => c.name === profile.interest) ?? null,
    [profile.interest]
  );
  const ready = Boolean(profile.name || profile.grade || profile.interest);

  useEffect(() => {
    if (ready) trackActivity({ type: "path-viewed" });
  }, [ready]);

  const steps = [
    {
      icon: MapPin,
      title: ready
        ? `Start: ${profile.name || "You"}${profile.grade ? `, KCSE ${profile.grade}` : ""}`
        : "Start: complete your profile above",
      detail: ready
        ? "Where you are right now."
        : "Save your name, grade, and interest to unlock your map.",
    },
    {
      icon: GraduationCap,
      title: career
        ? `Study ${career.name}`
        : "Pick a career interest",
      detail: career
        ? career.requirements
        : "We'll personalise these steps once you choose one.",
    },
    {
      icon: Building2,
      title: "Join a university or college",
      detail: career
        ? `Use the recommender below to find a school that matches ${profile.grade || "your grade"}.`
        : "Use the University Recommender below.",
    },
    {
      icon: Coins,
      title: "Apply for scholarships",
      detail:
        "HELB, Equity Wings to Fly, Mastercard Foundation, DAAD, Chevening — apply 9-12 months early.",
    },
    {
      icon: Briefcase,
      title: career ? `Become a ${career.roles[0]}` : "Become a professional",
      detail: career
        ? `Then explore: ${career.roles.slice(1, 4).join(", ")}.`
        : "Build a career you're proud of.",
    },
  ];

  return (
    <section id="path" className="py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-8 flex items-start gap-3">
            <div className="bg-secondary/15 text-secondary p-3 rounded-xl">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Your Dream Path</h2>
              <p className="text-sm text-muted-foreground">
                A simple roadmap from where you are to where you want to be.
              </p>
            </div>
          </div>

          <Card className="border-secondary/20 overflow-hidden">
            <CardContent className="p-6 md:p-8">
              {!ready && (
                <div className="mb-6 flex items-center gap-2 text-sm bg-muted/40 border border-border/40 rounded-lg px-4 py-3">
                  <Sparkles className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span>Save your profile above to personalise this map.</span>
                  <Button asChild size="sm" variant="ghost" className="ml-auto h-8">
                    <a href="#profile">Open profile</a>
                  </Button>
                </div>
              )}

              <ol className="relative space-y-6 md:space-y-7 pl-8 md:pl-10 border-l-2 border-dashed border-secondary/30">
                {steps.map((step, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <span className="absolute -left-[2.55rem] md:-left-[3.05rem] top-0 bg-secondary text-secondary-foreground w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center shadow-md">
                      <step.icon className="w-4 h-4 md:w-5 md:h-5" />
                    </span>
                    <div className="pt-1">
                      <h3 className="font-bold text-base md:text-lg leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
