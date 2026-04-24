import { Header } from "@/components/layout/header";
import { Hero } from "@/components/sections/hero";
import { Profile } from "@/components/sections/profile";
import { DreamPath } from "@/components/sections/dream-path";
import { Careers } from "@/components/sections/careers";
import { Recommender } from "@/components/sections/recommender";
import { Scholarships } from "@/components/sections/scholarships";
import { Courses } from "@/components/sections/courses";
import { Stats } from "@/components/sections/stats";
import { Tools } from "@/components/sections/tools";
import { Compare } from "@/components/sections/compare";
import { CareerPack } from "@/components/sections/career-pack";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/20 py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="bg-primary text-primary-foreground w-6 h-6 rounded flex items-center justify-center font-bold text-sm">
            E
          </div>
          <span className="font-serif font-bold text-lg tracking-tight text-foreground">
            EduPath <span className="text-primary">Africa</span>
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Empowering African students to find their path. Your future starts here.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col font-sans">
      <Header />
      <main className="flex-1">
        <Hero />
        <Profile />
        <DreamPath />
        <Stats />
        <Tools />
        <Careers />
        <Compare />
        <Courses />
        <Recommender />
        <Scholarships />
        <CareerPack />
      </main>
      <Footer />
    </div>
  );
}
