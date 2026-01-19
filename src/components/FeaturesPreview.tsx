import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Trophy, Sword } from "lucide-react";
import { useDiscordWidget, DISCORD_INVITE } from "@/hooks/useDiscordWidget";

const features = [
  {
    icon: Users,
    title: "Active Community",
    description: "Join hunters from around the world",
    link: "/community",
  },
  {
    icon: Trophy,
    title: "Rank System",
    description: "Rise from E-Rank to Shadow Monarch",
    link: "/ranks",
  },
  {
    icon: Sword,
    title: "Hunter Classes",
    description: "Choose your path and specialization",
    link: "/classes",
  },
];

const FeaturesPreview = () => {
  const { data: discordData } = useDiscordWidget();
  const onlineCount = discordData?.presence_count || 0;

  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            <span className="text-foreground">WHY JOIN </span>
            <span className="text-glow text-primary">THE GATE</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            More than just a community — it's a journey to greatness
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.link}
                className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/50 card-hover"
              >
                <div className="w-14 h-14 mb-6 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="font-body text-muted-foreground mb-4">
                  {feature.description}
                </p>
                <span className="font-body text-sm text-primary flex items-center gap-2">
                  Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Live stats bar */}
        {onlineCount > 0 && (
          <div className="flex items-center justify-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="font-display text-lg text-primary">{onlineCount}</span>
              <span className="font-body text-muted-foreground">hunters online now</span>
            </div>
            <Button
              size="sm"
              className="font-display bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => window.open(DISCORD_INVITE, "_blank")}
            >
              Join Them
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturesPreview;
