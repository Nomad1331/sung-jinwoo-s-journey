import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Swords, Flame, DoorOpen, Trophy, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import levelingHero from "@/assets/leveling-system-hero.png";

const LEVELING_SYSTEM_URL = "https://sololevelling-app.vercel.app/";

const features = [
  {
    icon: Swords,
    title: "Quests",
    description: "Track real-life tasks as quests. Complete them to earn XP and level up your Hunter profile."
  },
  {
    icon: Flame,
    title: "Habits",
    description: "Build daily habits that strengthen your character. Consistency is the key to becoming S-Rank."
  },
  {
    icon: DoorOpen,
    title: "Gates",
    description: "Challenge yourself with special gates - time-limited dungeons that test your dedication."
  },
  {
    icon: Trophy,
    title: "Rank System",
    description: "Progress through Hunter ranks from E to S as you complete quests and build habits."
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Set long-term goals and break them into manageable quests for steady progress."
  },
  {
    icon: Zap,
    title: "Level Up",
    description: "Watch your stats grow as you complete challenges. Every action brings you closer to greatness."
  }
];

const LevelingSystem = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/20 via-background to-background" />
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-accent/60"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: `-10%`,
                animation: `particle-rise ${4 + Math.random() * 4}s ease-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="text-center max-w-4xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-accent/30 bg-card/50 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-body text-muted-foreground">
                SYDEV'S OFFICIAL PROJECT
              </span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-accent" style={{ textShadow: '0 0 30px hsl(var(--accent)), 0 0 60px hsl(var(--accent) / 0.5)' }}>
                SOLO LEVELING
              </span>
              <br />
              <span className="text-foreground">SYSTEM</span>
            </h1>

            <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Track your real-life quests, build habits, and level up as a Hunter. 
              Transform your daily life into an epic Solo Leveling adventure.
            </p>

            <Button 
              size="lg"
              className="font-display text-lg px-10 py-7 bg-gradient-to-r from-accent via-primary to-accent bg-[length:200%_100%] animate-[shimmer_2s_ease-in-out_infinite] hover:shadow-[0_0_30px_hsl(var(--accent)/0.5)] transition-all duration-300"
              onClick={() => window.open(LEVELING_SYSTEM_URL, '_blank')}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              LAUNCH THE SYSTEM
            </Button>
          </div>

          {/* Screenshot Showcase */}
          <div className="relative max-w-5xl mx-auto">
            {/* Glow effect behind the image */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent/30 via-primary/20 to-accent/30 blur-3xl -z-10 scale-110" />
            
            {/* Decorative frame */}
            <div className="relative p-1 rounded-2xl bg-gradient-to-r from-accent via-primary to-accent">
              <div className="relative rounded-xl overflow-hidden bg-background">
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-16 h-16 border-l-2 border-t-2 border-accent/50 rounded-tl-xl" />
                <div className="absolute top-0 right-0 w-16 h-16 border-r-2 border-t-2 border-accent/50 rounded-tr-xl" />
                <div className="absolute bottom-0 left-0 w-16 h-16 border-l-2 border-b-2 border-accent/50 rounded-bl-xl" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-accent/50 rounded-br-xl" />
                
                <img 
                  src={levelingHero} 
                  alt="Solo Leveling System App" 
                  className="w-full h-auto"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -left-4 top-1/4 px-4 py-2 bg-card/90 backdrop-blur-sm border border-accent/30 rounded-lg animate-float hidden lg:block">
              <p className="font-display text-accent text-sm">QUEST COMPLETE</p>
              <p className="font-body text-xs text-muted-foreground">+50 XP</p>
            </div>
            <div className="absolute -right-4 top-1/3 px-4 py-2 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg animate-float hidden lg:block" style={{ animationDelay: '1s' }}>
              <p className="font-display text-primary text-sm">LEVEL UP!</p>
              <p className="font-body text-xs text-muted-foreground">Rank: D → C</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="text-foreground">SYSTEM </span>
            <span className="text-primary">FEATURES</span>
          </h2>
          <p className="font-body text-muted-foreground text-center max-w-2xl mx-auto mb-12">
            Everything you need to transform your daily grind into an epic Hunter journey
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="group p-6 bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl hover:border-accent/50 transition-all duration-300 hover:shadow-[0_0_20px_hsl(var(--accent)/0.1)]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 mb-4 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="font-body text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-primary/10 to-accent/5" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            <span className="text-foreground">READY TO </span>
            <span className="text-accent" style={{ textShadow: '0 0 20px hsl(var(--accent))' }}>AWAKEN</span>
            <span className="text-foreground">?</span>
          </h2>
          <p className="font-body text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
            The System has chosen you. Begin your journey and rise through the ranks.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="font-display text-lg px-10 py-7 bg-gradient-to-r from-accent via-primary to-accent bg-[length:200%_100%] animate-[shimmer_2s_ease-in-out_infinite] hover:shadow-[0_0_30px_hsl(var(--accent)/0.5)] transition-all duration-300"
              onClick={() => window.open(LEVELING_SYSTEM_URL, '_blank')}
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              BEGIN YOUR AWAKENING
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="font-display text-lg px-8 py-6 border-accent/50 text-accent hover:bg-accent/10"
              asChild
            >
              <Link to="/community">JOIN THE COMMUNITY</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LevelingSystem;
