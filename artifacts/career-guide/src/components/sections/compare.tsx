import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitCompare, Plus, X, CheckCircle, BookOpen, GraduationCap, Briefcase, Coins, Building2 } from "lucide-react";
import { CAREERS, type Career } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const MAX_PICKS = 3;

type Row = {
  label: string;
  icon: typeof CheckCircle;
  value: (c: Career) => string | string[];
};

const ROWS: Row[] = [
  {
    label: "Requirements",
    icon: CheckCircle,
    value: (c) => c.requirements,
  },
  {
    label: "Salary range",
    icon: Coins,
    value: (c) => c.guide.salary,
  },
  {
    label: "Study pathway",
    icon: GraduationCap,
    value: (c) => c.guide.pathways,
  },
  {
    label: "Key subjects",
    icon: BookOpen,
    value: (c) => c.guide.subjects,
  },
  {
    label: "Top roles",
    icon: Briefcase,
    value: (c) => c.roles.slice(0, 4),
  },
  {
    label: "Where you'd work",
    icon: Building2,
    value: (c) => c.guide.employers.slice(0, 4),
  },
];

function renderValue(value: string | string[]) {
  if (Array.isArray(value)) {
    return (
      <ul className="space-y-1.5 text-sm">
        {value.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-primary mt-0.5">•</span>
            <span className="text-muted-foreground leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  return <p className="text-sm text-muted-foreground leading-relaxed">{value}</p>;
}

export function Compare() {
  const [picks, setPicks] = useState<string[]>([CAREERS[0]!.id, CAREERS[3]!.id]);

  const addCareer = (id: string) => {
    if (!id || picks.includes(id) || picks.length >= MAX_PICKS) return;
    setPicks([...picks, id]);
  };

  const removeCareer = (id: string) => {
    setPicks(picks.filter((p) => p !== id));
  };

  const selected = picks
    .map((id) => CAREERS.find((c) => c.id === id))
    .filter((c): c is Career => Boolean(c));

  const available = CAREERS.filter((c) => !picks.includes(c.id));
  const canAdd = picks.length < MAX_PICKS && available.length > 0;

  return (
    <section id="compare" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-10 flex items-start gap-3">
          <div className="bg-primary/10 text-primary p-3 rounded-xl">
            <GitCompare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Compare Careers</h2>
            <p className="text-muted-foreground max-w-2xl">
              Hold up to {MAX_PICKS} careers side-by-side. See requirements, salary, study path, and roles in one view.
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">
            Comparing {selected.length} of {MAX_PICKS}:
          </span>
          {selected.map((c) => (
            <motion.span
              key={c.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 rounded-full pl-3 pr-1 py-1 text-sm font-medium"
            >
              {c.name}
              {selected.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeCareer(c.id)}
                  className="hover:bg-primary/20 rounded-full p-1 transition-colors"
                  aria-label={`Remove ${c.name}`}
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </motion.span>
          ))}
          {canAdd && (
            <Select value="" onValueChange={addCareer}>
              <SelectTrigger className="w-auto h-8 gap-2 border-dashed">
                <Plus className="w-3.5 h-3.5" />
                <SelectValue placeholder="Add career" />
              </SelectTrigger>
              <SelectContent>
                {available.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        {selected.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="p-12 text-center text-muted-foreground">
              Pick at least one career above to start comparing.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="hidden md:block overflow-x-auto -mx-4 md:mx-0">
              <div className="min-w-full inline-block align-middle px-4 md:px-0">
                <Card className="overflow-hidden">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-muted/40 border-b border-border/60">
                        <th className="p-4 w-44 text-xs uppercase tracking-wider font-bold text-muted-foreground">
                          Attribute
                        </th>
                        {selected.map((c) => (
                          <th
                            key={c.id}
                            className="p-4 text-base font-bold align-bottom"
                          >
                            {c.name}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <AnimatePresence>
                        {ROWS.map((row, idx) => (
                          <motion.tr
                            key={row.label}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.25, delay: idx * 0.04 }}
                            className="border-b border-border/40 last:border-0 align-top"
                          >
                            <td className="p-4 align-top">
                              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-muted-foreground">
                                <row.icon className="w-3.5 h-3.5 text-secondary" />
                                {row.label}
                              </div>
                            </td>
                            {selected.map((c) => (
                              <td key={c.id} className="p-4 align-top">
                                {renderValue(row.value(c))}
                              </td>
                            ))}
                          </motion.tr>
                        ))}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </Card>
              </div>
            </div>

            <div className="md:hidden grid grid-cols-1 gap-4">
              {selected.map((c) => (
                <Card key={c.id}>
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold">{c.name}</h3>
                      {selected.length > 1 && (
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => removeCareer(c.id)}
                          className="h-7 px-2 gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          Remove
                        </Button>
                      )}
                    </div>
                    {ROWS.map((row) => (
                      <div key={row.label}>
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-muted-foreground mb-2">
                          <row.icon className="w-3.5 h-3.5 text-secondary" />
                          {row.label}
                        </div>
                        {renderValue(row.value(c))}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
