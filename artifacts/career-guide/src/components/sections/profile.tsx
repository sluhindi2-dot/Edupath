import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { UserCircle2, Save, Check, Trash2 } from "lucide-react";
import { CAREERS, GRADES, type Grade } from "@/data";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProfile } from "@/hooks/use-profile";

export function Profile() {
  const { profile, setProfile, clear } = useProfile();
  const [name, setName] = useState("");
  const [grade, setGrade] = useState<Grade | "">("");
  const [interest, setInterest] = useState("");
  const [justSaved, setJustSaved] = useState(false);

  useEffect(() => {
    setName(profile.name);
    setGrade(profile.grade);
    setInterest(profile.interest);
  }, [profile.name, profile.grade, profile.interest]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({ name: name.trim(), grade, interest });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  };

  const handleClear = () => {
    clear();
    setName("");
    setGrade("");
    setInterest("");
  };

  const hasProfile = Boolean(profile.name || profile.grade || profile.interest);

  return (
    <section id="profile" className="py-16 md:py-20 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="bg-primary/10 text-primary p-3 rounded-xl">
              <UserCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Your Profile</h2>
              <p className="text-sm text-muted-foreground">
                Saved on this device. Used to tailor courses and recommendations.
              </p>
            </div>
          </div>

          <Card className="border-border/60">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSave} className="grid gap-5 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="profile-name">Your name</Label>
                  <Input
                    id="profile-name"
                    placeholder="e.g. Achieng"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-grade">KCSE Mean Grade</Label>
                  <Select
                    value={grade}
                    onValueChange={(v) => setGrade(v as Grade)}
                  >
                    <SelectTrigger id="profile-grade">
                      <SelectValue placeholder="Select grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {GRADES.map((g) => (
                        <SelectItem key={g} value={g}>
                          {g}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profile-interest">Top career interest</Label>
                  <Select value={interest} onValueChange={setInterest}>
                    <SelectTrigger id="profile-interest">
                      <SelectValue placeholder="Pick one" />
                    </SelectTrigger>
                    <SelectContent>
                      {CAREERS.map((c) => (
                        <SelectItem key={c.id} value={c.name}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="md:col-span-3 flex flex-col sm:flex-row gap-3 sm:items-center pt-2">
                  <Button type="submit" className="gap-2 w-full sm:w-auto">
                    {justSaved ? (
                      <>
                        <Check className="w-4 h-4" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        Save Profile
                      </>
                    )}
                  </Button>
                  {hasProfile && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleClear}
                      className="gap-2 w-full sm:w-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                      Clear
                    </Button>
                  )}
                  <p className="text-xs text-muted-foreground sm:ml-auto">
                    Stored only in your browser. Nothing leaves your device.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
