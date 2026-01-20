import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroGate from "@/assets/hero-gate.jpg";
import { useDiscordWidget, DISCORD_INVITE } from "@/hooks/useDiscordWidget";

const HeroSection = () => {
  const { data: discordData } = useDiscordWidget();
  const memberCount = discordData?.presence_count || 82;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroGate})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/60"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `-10%`,
              animation: `particle-rise ${4 + Math.random() * 4}s ease-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-primary/30 bg-card/50 backdrop-blur-sm animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm font-body text-muted-foreground">
            A NEW GATE HAS APPEARED
          </span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-wider animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <span className="text-glow text-primary">GATE</span>
          <span className="text-foreground"> OF </span>
          <span className="text-glow text-primary">GREATNESS</span>
        </h1>

        <p className="font-body text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Enter the realm of Shadows. Rise through the ranks.
        </p>
        <p className="font-body text-lg text-primary/80 mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Join Sydev's elite community of hunters.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button 
            size="lg" 
            className="font-display text-lg px-8 py-6 gate-glow-intense bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => window.open(DISCORD_INVITE, '_blank')}
          >
            ENTER THE GATE
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="font-display text-lg px-8 py-6 border-primary/50 text-primary hover:bg-primary/10"
            asChild
          >
            <Link to="/ranks">VIEW RANKS</Link>
          </Button>
        </div>

        {/* Special Leveling System Button */}
        <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <Link to="/leveling-system">
            <Button 
              size="lg"
              className="font-display text-lg px-10 py-7 relative overflow-hidden bg-gradient-to-r from-accent via-primary to-accent bg-[length:200%_100%] animate-[shimmer_2s_ease-in-out_infinite] text-accent-foreground shadow-[0_0_30px_hsl(var(--accent)/0.4),0_0_60px_hsl(var(--accent)/0.2)] hover:shadow-[0_0_40px_hsl(var(--accent)/0.6),0_0_80px_hsl(var(--accent)/0.3)] transition-all duration-300 border border-accent/50"
            >
              <span className="relative z-10 flex items-center gap-2">
                ⚔️ TRY THE LEVELING SYSTEM
              </span>
            </Button>
          </Link>
          <p className="font-body text-sm text-accent/70 mt-2">Sydev's Official Quest & Habit Tracker</p>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center">
            <p className="font-display text-3xl md:text-4xl font-bold text-primary text-glow-subtle">
              {memberCount}+
            </p>
            <p className="font-body text-sm text-muted-foreground">ONLINE</p>
          </div>
          <div className="text-center">
            <p className="font-display text-3xl md:text-4xl font-bold text-primary text-glow-subtle">6</p>
            <p className="font-body text-sm text-muted-foreground">CLASSES</p>
          </div>
          <div className="text-center">
            <p className="font-display text-3xl md:text-4xl font-bold text-primary text-glow-subtle">∞</p>
            <p className="font-body text-sm text-muted-foreground">POTENTIAL</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 rounded-full bg-primary animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
