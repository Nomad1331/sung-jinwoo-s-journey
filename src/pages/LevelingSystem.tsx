import { Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Sparkles, Users, Trophy, BarChart3, Gift, MessageCircle, Swords, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Import all screenshots
import levelingHome from "@/assets/leveling-home.png";
import levelingFriends from "@/assets/leveling-friends.png";
import levelingLeaderboard from "@/assets/leveling-leaderboard.png";
import levelingAnalytics from "@/assets/leveling-analytics.png";
import levelingAchievements from "@/assets/leveling-achievements.png";
import levelingRewards from "@/assets/leveling-rewards.png";
import levelingDiscord from "@/assets/leveling-discord.png";
import levelingGuilds from "@/assets/leveling-guilds.png";

const LEVELING_SYSTEM_URL = "https://sololevelling-app.vercel.app/";

interface FeatureShowcaseProps {
  title: string;
  description: string;
  images: string[];
  icon: React.ElementType;
  reverse?: boolean;
  gradient: string;
}

const FeatureShowcase = ({ title, description, images, icon: Icon, reverse = false, gradient }: FeatureShowcaseProps) => {
  return (
    <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center py-16 lg:py-24`}>
      {/* Text Content */}
      <div className={`flex-1 space-y-6 ${reverse ? 'lg:pl-8' : 'lg:pr-8'}`}>
        <div className={`inline-flex items-center gap-3 px-4 py-2 rounded-full bg-gradient-to-r ${gradient} bg-opacity-10`}>
          <Icon className="w-5 h-5 text-accent" />
          <span className="font-display text-sm font-bold tracking-wider text-accent uppercase">{title}</span>
        </div>
        <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground leading-tight">
          {title}
        </h3>
        <p className="font-body text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
        <Button 
          variant="outline"
          className="font-display border-accent/50 text-accent hover:bg-accent/10 gap-2"
          onClick={() => window.open(LEVELING_SYSTEM_URL, '_blank')}
        >
          <ExternalLink className="w-4 h-4" />
          Explore Feature
        </Button>
      </div>

      {/* Stacked Cards Image Display */}
      <div className="flex-1 relative">
        <div className="relative group">
          {/* Glow effect */}
          <div className={`absolute -inset-4 bg-gradient-to-r ${gradient} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500 rounded-3xl`} />
          
          {/* Stacked cards effect */}
          {images.length > 1 && (
            <>
              <div 
                className="absolute -top-4 -left-4 w-full h-full rounded-2xl border-2 border-accent/20 bg-card/30 backdrop-blur-sm transform rotate-[-4deg] transition-transform duration-300 group-hover:rotate-[-6deg]"
              />
              <div 
                className="absolute -top-2 -left-2 w-full h-full rounded-2xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm transform rotate-[-2deg] transition-transform duration-300 group-hover:rotate-[-3deg]"
              />
            </>
          )}
          
          {/* Main image with glowing border */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-accent/50 bg-background shadow-2xl shadow-accent/10 group-hover:shadow-accent/20 transition-all duration-500 group-hover:scale-[1.02]">
            {/* Animated border glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-accent opacity-50 blur-sm -z-10" />
            <div className="absolute inset-[1px] bg-background rounded-2xl" />
            
            <img 
              src={images[0]} 
              alt={title}
              className="relative z-10 w-full h-auto rounded-xl"
            />
            
            {/* Shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
          </div>

          {/* Decorative corner elements */}
          <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-accent/70 rounded-tr-lg" />
          <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-accent/70 rounded-bl-lg" />
        </div>
      </div>
    </div>
  );
};

const features: FeatureShowcaseProps[] = [
  {
    title: "Hunter Dashboard",
    description: "Your personal command center. Track your level, rank, power stats, and watch your progress in real-time. Allocate ability points to STR, AGI, INT, VIT, and SEN to customize your Hunter build. The System monitors your every move.",
    images: [levelingHome],
    icon: Target,
    gradient: "from-accent via-cyan-400 to-primary",
  },
  {
    title: "Connect with Hunters",
    description: "Build your hunter network. Add friends, compare stats, challenge each other to duels, and rise through the ranks together. See who's online and ready to hunt.",
    images: [levelingFriends],
    icon: Users,
    reverse: true,
    gradient: "from-purple-500 via-pink-500 to-accent",
  },
  {
    title: "Hunter Rankings",
    description: "Compete against hunters worldwide. Global leaderboards, weekly challenges, and rank-based competitions. Filter by level, power, or activity to see where you stand.",
    images: [levelingLeaderboard],
    icon: Trophy,
    gradient: "from-yellow-500 via-orange-500 to-red-500",
  },
  {
    title: "Progress Analytics",
    description: "Deep dive into your growth. Weekly summaries, XP tracking over time, habit completion rates, and all-time stats. Know your strengths. Eliminate your weaknesses.",
    images: [levelingAnalytics],
    icon: BarChart3,
    reverse: true,
    gradient: "from-accent via-teal-400 to-emerald-500",
  },
  {
    title: "Unlock Achievements",
    description: "Over 45+ achievements await. From Shadow Monarch to Early Adopter, each badge proves your dedication. Mythic, Legendary, and Epic tiers with exclusive rewards.",
    images: [levelingAchievements],
    icon: Sparkles,
    gradient: "from-amber-500 via-yellow-500 to-lime-500",
  },
  {
    title: "Reward Centre",
    description: "Earn credits through quests and habits, then redeem them for real rewards you define. Gaming time, favorite snacks, movies — you decide what motivates you.",
    images: [levelingRewards],
    icon: Gift,
    reverse: true,
    gradient: "from-pink-500 via-purple-500 to-indigo-500",
  },
  {
    title: "Join Guilds",
    description: "Unite with fellow hunters. Create or join guilds, battle alongside teammates, and participate in exclusive guild events. Strength in numbers.",
    images: [levelingGuilds],
    icon: Swords,
    gradient: "from-blue-500 via-cyan-500 to-accent",
  },
  {
    title: "Discord Integration",
    description: "Seamless connection with our Discord community. Use slash commands to check stats, claim daily rewards, view leaderboards, and sync your progress across platforms.",
    images: [levelingDiscord],
    icon: MessageCircle,
    reverse: true,
    gradient: "from-indigo-500 via-purple-500 to-accent",
  },
];

const LevelingSystem = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-8 overflow-hidden">
        {/* Dramatic background effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-background to-background" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-accent/20 via-transparent to-transparent blur-3xl" />
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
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

          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-accent/30 bg-card/50 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm font-body text-muted-foreground">
                COMMUNITY PROJECT • LIVE NOW
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-none">
              <span className="text-foreground">THE </span>
              <span 
                className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-400 to-primary"
                style={{ 
                  textShadow: '0 0 60px hsl(var(--accent) / 0.5)',
                  filter: 'drop-shadow(0 0 30px hsl(var(--accent) / 0.3))'
                }}
              >
                SYSTEM
              </span>
            </h1>

            <p className="font-body text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
              A Solo Leveling inspired productivity app. Track quests, build habits, 
              and <span className="text-accent font-semibold">level up your real life</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="font-display text-lg px-12 py-8 bg-gradient-to-r from-accent via-cyan-500 to-primary bg-[length:200%_100%] animate-[shimmer_2s_ease-in-out_infinite] hover:shadow-[0_0_40px_hsl(var(--accent)/0.6)] transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open(LEVELING_SYSTEM_URL, '_blank')}
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                ENTER THE SYSTEM
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-y border-accent/20 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "45+", label: "Achievements" },
              { value: "6", label: "Hunter Stats" },
              { value: "E→S", label: "Rank Progression" },
              { value: "∞", label: "Quests to Complete" },
            ].map((stat) => (
              <div key={stat.label} className="group">
                <div className="font-display text-4xl md:text-5xl font-bold text-accent group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="font-body text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcases */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">EXPLORE </span>
              <span className="text-accent">THE SYSTEM</span>
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Every feature designed to push you towards greatness
            </p>
          </div>

          <div className="divide-y divide-accent/10">
            {features.map((feature, index) => (
              <FeatureShowcase key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-accent/10 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-radial from-accent/30 via-transparent to-transparent blur-3xl" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            <span className="text-foreground">THE SYSTEM </span>
            <span 
              className="text-accent"
              style={{ textShadow: '0 0 30px hsl(var(--accent))' }}
            >
              AWAITS
            </span>
          </h2>
          <p className="font-body text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            "I alone level up." — Now it's your turn.
          </p>
          
          <Button 
            size="lg"
            className="font-display text-xl px-14 py-10 bg-gradient-to-r from-accent via-cyan-500 to-primary bg-[length:200%_100%] animate-[shimmer_2s_ease-in-out_infinite] hover:shadow-[0_0_50px_hsl(var(--accent)/0.7)] transition-all duration-300 transform hover:scale-105"
            onClick={() => window.open(LEVELING_SYSTEM_URL, '_blank')}
          >
            <ExternalLink className="w-6 h-6 mr-3" />
            BEGIN YOUR AWAKENING
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LevelingSystem;
