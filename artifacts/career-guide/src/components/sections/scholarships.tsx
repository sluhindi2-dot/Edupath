import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { SCHOLARSHIPS } from "@/data";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function Scholarships() {
  return (
    <section id="scholarships" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Fund Your Future</h2>
            <p className="text-lg text-muted-foreground">
              Education is an investment, but you don't have to shoulder it alone. 
              These prestigious scholarships help brilliant students access world-class education.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHOLARSHIPS.map((scholarship, index) => (
            <motion.div
              key={scholarship.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col bg-card hover:shadow-md transition-all border-border hover:border-primary/40 group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors text-primary">
                    <Award className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl leading-tight">{scholarship.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {scholarship.description}
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/5 justify-start px-0" asChild>
                    <a href={`https://www.google.com/search?q=${encodeURIComponent(scholarship.name + " apply")}`} target="_blank" rel="noopener noreferrer">
                      Find how to apply <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
