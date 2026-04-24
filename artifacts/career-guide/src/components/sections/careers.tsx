import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Briefcase, BookOpen, CheckCircle, Download, Users } from "lucide-react";
import { CAREERS } from "@/data";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { generateCareerGuidePdf } from "@/lib/career-pdf";
import { trackActivity } from "@/hooks/use-profile";

export function Careers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCareer, setExpandedCareer] = useState<string | null>(null);

  const filteredCareers = CAREERS.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="careers" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Careers</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">
            Browse through some of the most sought-after professions in Kenya and the world. Click on any career to see what it takes to get there.
          </p>
          
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input 
              type="search" 
              placeholder="Search careers (e.g., Engineering)..." 
              className="pl-10 h-12 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredCareers.map((career, index) => (
              <motion.div
                key={career.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card className="overflow-hidden border-border/50 hover:border-primary/30 transition-colors">
                  <Collapsible
                    open={expandedCareer === career.id}
                    onOpenChange={(isOpen) => {
                      setExpandedCareer(isOpen ? career.id : null);
                      if (isOpen) trackActivity({ type: "career-opened", id: career.id });
                    }}
                  >
                    <CollapsibleTrigger className="w-full text-left p-6 flex flex-col gap-2 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-md text-primary">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl font-bold">{career.name}</h3>
                      </div>
                      <p className="text-muted-foreground text-sm line-clamp-2 mt-2">
                        {career.description}
                      </p>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <div className="px-6 pb-6 pt-2 space-y-4 border-t border-border/30 bg-muted/10">
                        <div>
                          <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-2 uppercase tracking-wider">
                            <CheckCircle className="w-4 h-4 text-secondary" /> 
                            Requirements
                          </h4>
                          <p className="text-sm text-muted-foreground">{career.requirements}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-2 uppercase tracking-wider">
                            <BookOpen className="w-4 h-4 text-primary" /> 
                            Study Tips
                          </h4>
                          <p className="text-sm text-muted-foreground">{career.studyTips}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-foreground flex items-center gap-2 mb-2 uppercase tracking-wider">
                            <Users className="w-4 h-4 text-secondary" />
                            Possible Roles
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {career.roles.map((role) => (
                              <span
                                key={role}
                                className="text-xs font-medium bg-secondary/10 text-secondary-foreground border border-secondary/20 px-2.5 py-1 rounded-full"
                              >
                                {role}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="pt-2">
                          <Button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              generateCareerGuidePdf(career);
                              trackActivity({ type: "guide-downloaded", id: career.id });
                            }}
                            className="w-full sm:w-auto gap-2"
                          >
                            <Download className="w-4 h-4" />
                            Download Career Guide (PDF)
                          </Button>
                          <p className="text-xs text-muted-foreground mt-2">
                            A printable folder with the full career path, salary, employers, and free study resources.
                          </p>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {filteredCareers.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No careers found matching "{searchQuery}". Try a different search term.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
