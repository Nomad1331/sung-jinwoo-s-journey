import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { DISCORD_INVITE } from "@/hooks/useDiscordWidget";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Ranks", path: "/ranks" },
  { name: "Classes", path: "/classes" },
  { name: "Community", path: "/community" },
  { name: "About", path: "/about" },
];

// Leveling System special button styles
const levelingButtonStyles = `
  relative font-display text-sm font-bold px-4 py-2 rounded-lg
  bg-gradient-to-r from-purple-700 via-violet-600 to-purple-700
  text-white shadow-lg
  border border-purple-400/40
  hover:shadow-[0_0_25px_hsl(280_70%_50%/0.6),inset_0_1px_0_hsl(280_70%_70%/0.4)]
  transition-all duration-300 transform hover:scale-105
  before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-b before:from-white/20 before:to-transparent before:opacity-60
  after:absolute after:inset-[2px] after:rounded-md after:bg-gradient-to-b after:from-purple-600/80 after:via-violet-700/90 after:to-purple-900/80 after:-z-10
`;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
          <Link to="/" className="flex items-center gap-2">
            <span className="font-display text-lg font-bold text-primary text-glow-subtle">
              GoG
            </span>
            <span className="hidden sm:block font-body text-sm text-muted-foreground">
              Gate of Greatness
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body text-sm transition-colors ${
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Special Leveling System Button */}
            <Link
              to="/leveling-system"
              className={levelingButtonStyles}
            >
              <span className="relative z-10 flex items-center gap-1">
                ⚔️ Leveling System
              </span>
            </Link>
            
            <Button
              size="sm"
              className="font-display bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => window.open(DISCORD_INVITE, "_blank")}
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
          <div className="md:hidden py-4 border-t border-border bg-background/95 backdrop-blur-md">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-body text-sm transition-colors ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Special Leveling System Button - Mobile */}
              <Link
                to="/leveling-system"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`${levelingButtonStyles} text-center`}
              >
                <span className="relative z-10 flex items-center justify-center gap-1">
                  ⚔️ Leveling System
                </span>
              </Link>
              
              <Button
                size="sm"
                className="font-display bg-primary text-primary-foreground hover:bg-primary/90 w-full"
                onClick={() => window.open(DISCORD_INVITE, "_blank")}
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
