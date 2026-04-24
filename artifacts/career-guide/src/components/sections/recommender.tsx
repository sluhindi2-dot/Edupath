import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, GraduationCap, Coins, Search, ArrowRight } from "lucide-react";
import { CAREERS, GRADES, GRADE_RANKING, UNIVERSITIES, University } from "@/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { trackActivity } from "@/hooks/use-profile";

export function Recommender() {
  const [career, setCareer] = useState<string>("");
  const [grade, setGrade] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [results, setResults] = useState<University[] | null>(null);

  const handleSearch = () => {
    if (!career || !grade || !budget || !location) return;

    const selectedCareerName = CAREERS.find(c => c.id === career)?.name;
    const gradeRank = GRADE_RANKING[grade as keyof typeof GRADE_RANKING];

    const matches = UNIVERSITIES.filter(uni => {
      // Check location
      if (location !== "Any" && uni.location !== location) return false;
      
      // Check budget - low budget always passes, medium passes low/medium, high passes all
      const budgetLevels = { Low: 1, Medium: 2, High: 3 };
      const userBudget = budgetLevels[budget as keyof typeof budgetLevels];
      const uniCost = budgetLevels[uni.cost as keyof typeof budgetLevels];
      if (uniCost > userBudget) return false;

      // Check grade
      const uniGradeRank = GRADE_RANKING[uni.minGrade];
      if (gradeRank < uniGradeRank) return false;

      // Check course
      if (selectedCareerName && !uni.courses.includes(selectedCareerName)) return false;

      return true;
    });

    setResults(matches);
    trackActivity({ type: "recommendation-run" });
  };

  return (
    <section id="recommender" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">University Recommender</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tell us your results and goals, and we'll show you where you could be heading next. 
            Don't worry if your grades aren't perfect yet—there's a path for everyone.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <Card className="shadow-lg border-primary/20">
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="career">Desired Career</Label>
                  <Select value={career} onValueChange={setCareer}>
                    <SelectTrigger id="career">
                      <SelectValue placeholder="Select a career" />
                    </SelectTrigger>
                    <SelectContent>
                      {CAREERS.map(c => (
                        <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="grade">KCSE Mean Grade</Label>
                  <Select value={grade} onValueChange={setGrade}>
                    <SelectTrigger id="grade">
                      <SelectValue placeholder="Select your grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {GRADES.map(g => (
                        <SelectItem key={g} value={g}>{g}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Level</Label>
                  <Select value={budget} onValueChange={setBudget}>
                    <SelectTrigger id="budget">
                      <SelectValue placeholder="Select budget level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Low">Low (Govt Sponsored / HELB)</SelectItem>
                      <SelectItem value="Medium">Medium (Self Sponsored / Partial Scholarship)</SelectItem>
                      <SelectItem value="High">High (International / Fully Self Sponsored)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Preferred Location</Label>
                  <Select value={location} onValueChange={setLocation}>
                    <SelectTrigger id="location">
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Kenya">Kenya Only</SelectItem>
                      <SelectItem value="Abroad">Abroad</SelectItem>
                      <SelectItem value="Any">Any Location</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full text-base h-12" 
                  onClick={handleSearch}
                  disabled={!career || !grade || !budget || !location}
                >
                  <Search className="w-5 h-5 mr-2" /> Find My Match
                </Button>
              </CardFooter>
            </Card>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {results === null ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center min-h-[400px] border-2 border-dashed border-border rounded-xl p-8 text-center"
                >
                  <div>
                    <GraduationCap className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
                    <h3 className="text-xl font-bold mb-2">Ready to see your options?</h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      Fill out your profile on the left and click "Find My Match" to discover universities that fit your academic goals and budget.
                    </p>
                  </div>
                </motion.div>
              ) : results.length > 0 ? (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl font-bold mb-6">Found {results.length} Matches</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {results.map((uni, index) => (
                      <motion.div
                        key={uni.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="h-full flex flex-col hover:border-secondary/50 transition-colors">
                          <CardHeader className="pb-4">
                            <CardTitle className="text-lg flex justify-between items-start gap-4">
                              {uni.name}
                              <Badge variant="outline" className="shrink-0 bg-background">
                                <MapPin className="w-3 h-3 mr-1 inline" /> {uni.location}
                              </Badge>
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="flex-1 space-y-4 text-sm pb-4">
                            <div className="flex gap-2">
                              <GraduationCap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <div>
                                <span className="font-semibold block mb-1">Offered Course</span>
                                <span className="text-muted-foreground">{CAREERS.find(c => c.id === career)?.name}</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Coins className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                              <div>
                                <span className="font-semibold block mb-1">Financial Aid</span>
                                <span className="text-muted-foreground">{uni.scholarship}</span>
                              </div>
                            </div>
                          </CardContent>
                          <CardFooter className="pt-0 mt-auto">
                            <Button variant="ghost" className="w-full justify-between" asChild>
                              <a href={`https://www.google.com/search?q=${encodeURIComponent(uni.name + " " + CAREERS.find(c => c.id === career)?.name)}`} target="_blank" rel="noopener noreferrer">
                                Research more <ArrowRight className="w-4 h-4" />
                              </a>
                            </Button>
                          </CardFooter>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center min-h-[400px]"
                >
                  <Card className="w-full max-w-md text-center shadow-md bg-secondary/5 border-secondary/20">
                    <CardContent className="pt-8 pb-8 px-8">
                      <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <MapPin className="w-8 h-8 text-secondary" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-foreground">Let's pivot a bit!</h3>
                      <p className="text-muted-foreground mb-6 text-balance">
                        We couldn't find a direct match for this specific combination. Don't let this discourage you—there are always alternative paths to your dream career.
                      </p>
                      <ul className="text-left space-y-3 text-sm bg-background p-4 rounded-lg border">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">•</span>
                          <span><strong>Try expanding your location:</strong> Selecting "Any Location" might reveal more options.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">•</span>
                          <span><strong>Consider diploma courses:</strong> Many degree careers offer diploma entry routes with lower grade requirements.</span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
