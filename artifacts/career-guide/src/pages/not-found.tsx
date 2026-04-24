import { Card, CardContent } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center bg-background">
      <Card className="w-full max-w-md mx-4 border-border/50 shadow-lg">
        <CardContent className="pt-10 pb-8 px-6 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
            <MapPin className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-4">Off the map</h1>
          <p className="text-muted-foreground mb-8 text-lg">
            This path doesn't seem to lead anywhere. Let's get you back to finding your actual future.
          </p>
          <Button asChild size="lg" className="w-full text-base">
            <Link href="/">Back to the Guide</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

