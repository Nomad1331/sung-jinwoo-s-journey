import { Youtube, Instagram, MessageCircle } from "lucide-react";
import { DISCORD_INVITE, YOUTUBE_URL } from "@/hooks/useDiscordWidget";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo/Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-display text-xl font-bold text-primary text-glow-subtle mb-2">
              GATE OF GREATNESS
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              A Solo Leveling themed community by Sydev
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              href={DISCORD_INVITE}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-colors opacity-50 cursor-not-allowed"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="font-body text-sm text-muted-foreground">
              © {currentYear} Gate of Greatness
            </p>
            <p className="font-body text-xs text-muted-foreground/60">
              Solo Leveling is owned by D&C Media/DUBU
            </p>
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-8 pt-8 border-t border-border/50 text-center">
          <p className="font-display text-xs text-muted-foreground/40 tracking-widest">
            ARISE
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
