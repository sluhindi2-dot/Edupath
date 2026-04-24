import { Wand2 } from "lucide-react";
import { Coach } from "./coach";
import { Quiz } from "./quiz";

export function Tools() {
  return (
    <section id="tools" className="py-16 md:py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="mb-10 flex items-start gap-3">
          <div className="bg-primary/10 text-primary p-3 rounded-xl">
            <Wand2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Interactive Tools</h2>
            <p className="text-muted-foreground max-w-2xl">
              A quick quiz to point you in a direction, and a coach you can ask anything.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Quiz />
          <Coach />
        </div>
      </div>
    </section>
  );
}
