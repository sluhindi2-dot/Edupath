import { Link } from "wouter";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="bg-primary text-primary-foreground w-8 h-8 rounded-lg flex items-center justify-center font-bold text-lg">
            E
          </div>
          <span className="font-serif font-bold text-xl tracking-tight text-foreground">
            EduPath <span className="text-primary">Africa</span>
          </span>
        </Link>
        <nav className="hidden md:flex gap-5 text-sm font-medium">
          <a href="#profile" className="text-muted-foreground hover:text-foreground transition-colors">Profile</a>
          <a href="#path" className="text-muted-foreground hover:text-foreground transition-colors">Path</a>
          <a href="#tools" className="text-muted-foreground hover:text-foreground transition-colors">Tools</a>
          <a href="#careers" className="text-muted-foreground hover:text-foreground transition-colors">Careers</a>
          <a href="#compare" className="text-muted-foreground hover:text-foreground transition-colors">Compare</a>
          <a href="#courses" className="text-muted-foreground hover:text-foreground transition-colors">Courses</a>
          <a href="#recommender" className="text-muted-foreground hover:text-foreground transition-colors">Universities</a>
          <a href="#scholarships" className="text-muted-foreground hover:text-foreground transition-colors">Scholarships</a>
        </nav>
      </div>
    </header>
  );
}
