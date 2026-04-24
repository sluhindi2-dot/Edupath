import { useMemo } from "react";
import { motion } from "framer-motion";
import { GraduationCap, PlayCircle, RotateCcw, CheckCircle2, Sparkles } from "lucide-react";
import { CAREERS } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useProfile, useCourseProgress } from "@/hooks/use-profile";

export function Courses() {
  const { profile } = useProfile();
  const { progress, completeLesson, resetCourse } = useCourseProgress();

  const featured = useMemo(() => {
    if (profile.interest) {
      const match = CAREERS.find((c) => c.name === profile.interest);
      if (match) return match;
    }
    return CAREERS[0]!;
  }, [profile.interest]);

  const otherCareers = CAREERS.filter((c) => c.id !== featured.id);
  const completed = progress[featured.id] ?? 0;
  const total = featured.course.lessons.length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const currentLesson = completed < total ? featured.course.lessons[completed] : null;
  const finished = completed >= total;

  return (
    <section id="courses" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-10 flex items-start gap-3">
          <div className="bg-primary/10 text-primary p-3 rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Free Micro-Courses</h2>
            <p className="text-muted-foreground max-w-2xl">
              Bite-sized lessons that introduce you to a career in five quick reads. Save your profile to unlock the course matched to your top interest.
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-6 md:p-8 space-y-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-primary mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    {profile.interest ? "Matched to your profile" : "Featured course"}
                  </div>
                  <h3 className="text-2xl font-bold">{featured.course.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {total} lessons · about 10 minutes total
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">{pct}%</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">
                    Complete
                  </div>
                </div>
              </div>

              <Progress value={pct} className="h-2" />

              {currentLesson ? (
                <div className="bg-card border border-border/50 rounded-lg p-5 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    <PlayCircle className="w-4 h-4 text-primary" />
                    Lesson {completed + 1} of {total}
                  </div>
                  <p className="text-base leading-relaxed">{currentLesson}</p>
                  <Button
                    onClick={() => completeLesson(featured.id, total)}
                    className="gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark lesson done
                  </Button>
                </div>
              ) : (
                <div className="bg-card border border-border/50 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary p-2 rounded-full">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold">Course complete. Well done.</p>
                      <p className="text-sm text-muted-foreground">
                        Download the full guide for deeper detail.
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => resetCourse(featured.id)}
                    className="gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart
                  </Button>
                </div>
              )}

              <ol className="space-y-2 pt-2">
                {featured.course.lessons.map((lesson, idx) => {
                  const done = idx < completed;
                  const active = idx === completed && !finished;
                  return (
                    <li
                      key={idx}
                      className={`flex items-start gap-3 text-sm py-2 px-3 rounded-md transition-colors ${
                        done
                          ? "text-muted-foreground line-through"
                          : active
                          ? "bg-primary/10 text-foreground font-medium"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        className={`flex-shrink-0 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
                          done
                            ? "bg-primary/20 text-primary"
                            : active
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {done ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                      </span>
                      <span className="pt-0.5">{lesson}</span>
                    </li>
                  );
                })}
              </ol>
            </CardContent>
          </Card>
        </motion.div>

        <div className="mt-12">
          <h3 className="text-lg font-bold mb-4">Other Courses</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {otherCareers.map((career) => {
              const cDone = progress[career.id] ?? 0;
              const cTotal = career.course.lessons.length;
              const cPct = cTotal === 0 ? 0 : Math.round((cDone / cTotal) * 100);
              return (
                <button
                  key={career.id}
                  onClick={() => completeLesson(career.id, cTotal)}
                  className="text-left bg-card border border-border/50 rounded-lg p-4 hover:border-primary/40 hover:bg-muted/30 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-bold text-sm group-hover:text-primary transition-colors">
                      {career.course.title}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium">
                      {cDone}/{cTotal}
                    </span>
                  </div>
                  <Progress value={cPct} className="h-1.5" />
                </button>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Tap any course to start its next lesson.
          </p>
        </div>
      </div>
    </section>
  );
}
