import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Package, Download, Check, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CAREERS, UNIVERSITIES, SCHOLARSHIPS } from "@/data";
import { trackActivity } from "@/hooks/use-profile";

const PACK_KEY = "careerguide.pack.v1";

type PackMeta = { savedAt: string; careerCount: number };

export function CareerPack() {
  const [meta, setMeta] = useState<PackMeta | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(PACK_KEY);
      if (raw) setMeta(JSON.parse(raw) as PackMeta);
    } catch {
      /* ignore */
    }
  }, []);

  const handleDownload = () => {
    const payload = {
      generatedAt: new Date().toISOString(),
      profile: JSON.parse(window.localStorage.getItem("careerguide.profile.v1") || "null"),
      progress: JSON.parse(window.localStorage.getItem("careerguide.progress.v1") || "null"),
      stats: JSON.parse(window.localStorage.getItem("careerguide.stats.v1") || "null"),
      careers: CAREERS,
      universities: UNIVERSITIES,
      scholarships: SCHOLARSHIPS,
    };
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "career-pack.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    const next: PackMeta = {
      savedAt: new Date().toISOString(),
      careerCount: CAREERS.length,
    };
    window.localStorage.setItem(PACK_KEY, JSON.stringify(next));
    setMeta(next);
    trackActivity({ type: "pack-downloaded" });
  };

  return (
    <section id="pack" className="py-12 md:py-16 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 border border-border/50 rounded-2xl p-6 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6"
        >
          <div className="bg-background/80 text-primary p-4 rounded-2xl shadow-sm flex-shrink-0">
            <Package className="w-8 h-8" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-primary mb-2">
              <WifiOff className="w-3.5 h-3.5" />
              Offline Pack
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Download Career Pack</h2>
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">
              All {CAREERS.length} careers, {UNIVERSITIES.length} universities, and{" "}
              {SCHOLARSHIPS.length} scholarships in a single file. Save it for later, share it
              with a friend, or open it offline on a slow connection.
            </p>
            {meta && (
              <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-green-600" />
                Last saved {new Date(meta.savedAt).toLocaleString()}
              </p>
            )}
          </div>
          <Button onClick={handleDownload} size="lg" className="gap-2 w-full md:w-auto">
            <Download className="w-4 h-4" />
            Download
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
