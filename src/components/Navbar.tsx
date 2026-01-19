import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold text-primary text-glow-subtle">
              GoG
            </span>
            <span className="hidden sm:block font-body text-sm text-muted-foreground">
              Gate of Greatness
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("ranks")}
              className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Ranks
            </button>
            <button
              onClick={() => scrollToSection("classes")}
              className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              Classes
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="font-body text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <Button
              size="sm"
              className="font-display bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => window.open("https://discord.gg/VPQfFpjvWc", "_blank")}
            >
              Join Discord
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("ranks")}
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Ranks
              </button>
              <button
                onClick={() => scrollToSection("classes")}
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors text-left"
              >
                Classes
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="font-body text-sm text-muted-foreground hover:text-primary transition-colors text-left"
              >
                About
              </button>
              <Button
                size="sm"
                className="font-display bg-primary text-primary-foreground hover:bg-primary/90 w-full"
                onClick={() => window.open("https://discord.gg/VPQfFpjvWc", "_blank")}
              >
                Join Discord
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
