import { useRef, useState } from "react";
import { Bot, Send, User2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { trackActivity } from "@/hooks/use-profile";

type Message = { role: "user" | "coach"; text: string };

const RULES: { keys: string[]; answer: string }[] = [
  {
    keys: ["medicine", "doctor", "mbchb", "surgeon"],
    answer:
      "To study Medicine, aim for KCSE mean grade A- with A- in Biology, Chemistry, and at least B+ in English. The MBChB programme runs for 6 years followed by a 1-year internship.",
  },
  {
    keys: ["engineer", "engineering"],
    answer:
      "Engineering needs a strong B+ in Mathematics and Physics. Pick a branch (civil, electrical, mechanical, software) by the end of second year and start small DIY or coding projects now.",
  },
  {
    keys: ["scholarship", "bursary", "funding", "fees", "money"],
    answer:
      "Look at HELB, Equity Wings to Fly, KCB Foundation, Mastercard Foundation, DAAD, and Chevening. Local bursaries from your county and constituency (NG-CDF) are also worth applying for.",
  },
  {
    keys: ["computer", "software", "coding", "tech", "programming", "developer"],
    answer:
      "You only need a C+ to get into most CS programs. Start free tutorials on FreeCodeCamp, build small projects, and put them on GitHub. Kenya's tech sector and remote work make this one of the highest-leverage careers.",
  },
  {
    keys: ["law", "lawyer", "advocate"],
    answer:
      "Law (LLB) is 4 years, then Kenya School of Law (KSL) for 1 year and pupillage. Read widely, debate, and learn to write clearly. Aim for B+ overall with strong English.",
  },
  {
    keys: ["nurse", "nursing"],
    answer:
      "BScN takes 4 years and KRN diploma takes 3.5 years. Minimum is C+ with C+ in Biology and Chemistry. Kenyan nurses are also in high demand in the UK, Gulf, and US.",
  },
  {
    keys: ["teacher", "teaching", "education"],
    answer:
      "B.Ed is 4 years (mean grade C+); a teaching diploma is 3. Register with TSC after qualifying. The new CBC curriculum has expanded teaching opportunities.",
  },
  {
    keys: ["business", "finance", "accountant", "cpa"],
    answer:
      "B.Com or BBA opens many doors. Add CPA, ACCA, or CFA certifications for accounting and finance roles. C+ with C+ in Maths is the typical minimum.",
  },
  {
    keys: ["agriculture", "farming", "agribusiness"],
    answer:
      "Agriculture is one of Kenya's biggest opportunities. Look at B.Sc Agriculture, Agribusiness, or Food Science. Start a small kitchen-garden or poultry side-hustle while still studying.",
  },
  {
    keys: ["architecture", "architect"],
    answer:
      "Bachelor of Architecture is 5-6 years and you'll need a strong portfolio. Aim for B+ with strong Maths and Physics, plus visual creativity. BORAQS registration follows after graduation.",
  },
  {
    keys: ["grade", "kcse", "improve", "retake", "fail"],
    answer:
      "If your grade isn't where you want it, you have options: a diploma can bridge to a degree later, KMTC and TVET courses are great launchpads, and you can also retake KCSE as a private candidate.",
  },
  {
    keys: ["university", "college", "where", "campus"],
    answer:
      "Use the University Recommender below to see which universities match your grade, budget, and location. Both public and private universities have strong programs depending on your field.",
  },
  {
    keys: ["salary", "pay", "earn", "income"],
    answer:
      "Salaries depend on field and experience. Tech and medicine usually pay the highest at entry level in Kenya. Open the career card for an indicative salary range.",
  },
  {
    keys: ["abroad", "overseas", "international", "study abroad"],
    answer:
      "DAAD (Germany), Chevening (UK), Fulbright (USA), MEXT (Japan), and Mastercard Foundation programs all sponsor Kenyan students. Apply 9-12 months before intake.",
  },
];

const FALLBACK =
  "Focus on your strengths, keep improving your grades, and explore multiple paths. Try asking about a specific career, scholarships, grades, or universities.";

function answerFor(input: string): string {
  const text = input.toLowerCase();
  for (const rule of RULES) {
    if (rule.keys.some((k) => text.includes(k))) return rule.answer;
  }
  return FALLBACK;
}

const SUGGESTIONS = [
  "How do I become a doctor?",
  "Tell me about scholarships",
  "What if my grade is C+?",
  "Best path for tech?",
];

export function Coach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "coach",
      text: "Hi, I'm your Career Coach. Ask me about careers, KCSE grades, scholarships, or universities.",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const reply = answerFor(trimmed);
    setMessages((m) => [
      ...m,
      { role: "user", text: trimmed },
      { role: "coach", text: reply },
    ]);
    setInput("");
    trackActivity({ type: "coach-asked" });
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    });
  };

  const ask = (text: string) => {
    setInput(text);
  };

  return (
    <Card className="border-primary/20 h-full flex flex-col">
      <CardContent className="p-5 md:p-6 flex-1 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2.5 rounded-xl">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold">AI Career Coach</h3>
            <p className="text-xs text-muted-foreground">
              Quick answers, no signup. Runs on your device.
            </p>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex-1 min-h-[260px] max-h-[320px] overflow-y-auto bg-muted/20 rounded-lg p-3 space-y-3 border border-border/40"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2 ${msg.role === "user" ? "justify-end" : ""}`}
            >
              {msg.role === "coach" && (
                <div className="bg-primary/10 text-primary p-1.5 rounded-full h-7 w-7 flex-shrink-0 flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}
              <div
                className={`text-sm rounded-2xl px-3.5 py-2 max-w-[85%] leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border/50"
                }`}
              >
                {msg.text}
              </div>
              {msg.role === "user" && (
                <div className="bg-secondary/20 text-secondary-foreground p-1.5 rounded-full h-7 w-7 flex-shrink-0 flex items-center justify-center">
                  <User2 className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => ask(s)}
              className="text-xs bg-muted/50 hover:bg-muted border border-border/40 rounded-full px-3 py-1 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="flex gap-2">
          <Input
            placeholder="Ask a question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={!input.trim()}>
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
