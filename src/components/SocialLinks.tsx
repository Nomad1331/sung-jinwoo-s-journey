import { Button } from "@/components/ui/button";
import { Youtube, Instagram, MessageCircle } from "lucide-react";

const platforms = [
  {
    name: "Discord",
    description: "Join 82+ hunters in our community",
    icon: MessageCircle,
    color: "from-indigo-500 to-violet-500",
    href: "https://discord.gg/VPQfFpjvWc",
    status: "ACTIVE",
    cta: "Join Server",
  },
  {
    name: "YouTube",
    description: "Watch Solo Leveling content and more",
    icon: Youtube,
    color: "from-red-500 to-rose-500",
    href: "https://youtube.com/@Sydev",
    status: "ACTIVE",
    cta: "Subscribe",
  },
  {
    name: "Instagram",
    description: "Behind the scenes and community highlights",
    icon: Instagram,
    color: "from-pink-500 to-purple-500",
    href: "#",
    status: "COMING SOON",
    cta: "Coming Soon",
  },
];

const SocialLinks = () => {
  return (
    <section className="py-24 bg-gate-gradient">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/30 bg-card/50">
            <span className="text-sm font-body text-muted-foreground">EXPANDING UNIVERSE</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">JOIN THE </span>
            <span className="text-glow text-primary">MOVEMENT</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            We're building something bigger. Connect with us across multiple platforms and be part of the journey.
          </p>
        </div>

        {/* Platform cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;
            const isComingSoon = platform.status === "COMING SOON";
            
            return (
              <div
                key={platform.name}
                className={`relative group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 card-hover ${isComingSoon ? 'opacity-70' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Status badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-display ${
                  isComingSoon 
                    ? 'bg-muted text-muted-foreground' 
                    : 'bg-primary/20 text-primary'
                }`}>
                  {platform.status}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${platform.color} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  {platform.name}
                </h3>
                <p className="font-body text-muted-foreground mb-6">
                  {platform.description}
                </p>

                {/* CTA */}
                <Button
                  className={`w-full font-display ${
                    isComingSoon 
                      ? 'bg-muted text-muted-foreground cursor-not-allowed' 
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                  disabled={isComingSoon}
                  onClick={() => !isComingSoon && window.open(platform.href, '_blank')}
                >
                  {platform.cta}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SocialLinks;
