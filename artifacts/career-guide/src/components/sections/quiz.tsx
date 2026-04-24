import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, RotateCcw, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trackActivity } from "@/hooks/use-profile";

type Answer = {
  id: string;
  label: string;
  recommendation: string;
  anchor?: string;
};

const ANSWERS: Answer[] = [
  {
    id: "science",
    label: "Solving science puzzles",
    recommendation: "Medicine, Engineering, or Nursing",
    anchor: "#careers",
  },
  {
    id: "design",
    label: "Designing or building things",
    recommendation: "Architecture or Engineering",
    anchor: "#careers",
  },
  {
    id: "people",
    label: "Helping or teaching people",
    recommendation: "Teaching, Nursing, or Law",
    anchor: "#careers",
  },
  {
    id: "tech",
    label: "Computers and technology",
    recommendation: "Computer Science / Software Engineering",
    anchor: "#careers",
  },
  {
    id: "business",
    label: "Business, money, and trade",
    recommendation: "Business & Finance or Entrepreneurship",
    anchor: "#careers",
  },
  {
    id: "outdoors",
    label: "Working outdoors / with nature",
    recommendation: "Agriculture / Agribusiness",
    anchor: "#careers",
  },
];

export function Quiz() {
  const [picked, setPicked] = useState<Answer | null>(null);

  const choose = (a: Answer) => {
    setPicked(a);
    trackActivity({ type: "quiz-taken" });
  };

  return (
    <Card className="border-secondary/30 h-full flex flex-col">
      <CardContent className="p-5 md:p-6 flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-secondary/15 text-secondary p-2.5 rounded-xl">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Career Quiz</h3>
            <p className="text-xs text-muted-foreground">
              One question. A useful nudge in the right direction.
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <p className="font-medium mb-3">What do you enjoy most?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ANSWERS.map((answer) => {
              const active = picked?.id === answer.id;
              return (
                <button
                  key={answer.id}
                  type="button"
                  onClick={() => choose(answer)}
                  className={`text-left text-sm rounded-lg border px-3.5 py-2.5 transition-colors ${
                    active
                      ? "bg-secondary/15 border-secondary text-foreground font-medium"
                      : "bg-card hover:bg-muted/40 border-border/50"
                  }`}
                >
                  {answer.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence>
            {picked && (
              <motion.div
                key={picked.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="mt-5 bg-gradient-to-br from-secondary/10 to-transparent border border-secondary/30 rounded-lg p-4"
              >
                <div className="text-xs uppercase tracking-wider font-bold text-secondary mb-1">
                  Recommended
                </div>
                <p className="text-base font-bold mb-3">{picked.recommendation}</p>
                <div className="flex items-center gap-2">
                  <Button asChild size="sm" variant="default">
                    <a href={picked.anchor ?? "#careers"} className="gap-2">
                      Explore careers
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setPicked(null)}
                    className="gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Retake
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
