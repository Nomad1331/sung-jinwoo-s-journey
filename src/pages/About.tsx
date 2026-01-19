import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { DISCORD_INVITE } from "@/hooks/useDiscordWidget";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Back link */}
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-body text-sm">Back to Home</span>
          </Link>

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/30 bg-card/50">
              <span className="text-sm font-body text-muted-foreground">OUR STORY</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              <span className="text-glow text-primary">THE GATE</span>
              <span className="text-foreground"> AWAITS</span>
            </h1>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Main story */}
            <div className="prose prose-invert max-w-none mb-16">
              <div className="p-8 md:p-12 rounded-3xl bg-card border border-border mb-8">
                <p className="font-body text-xl text-muted-foreground leading-relaxed mb-6">
                  In a world where <span className="text-primary">Gates</span> appear without warning,
                  only those with the will to grow stronger can survive. 
                  <span className="text-primary font-semibold"> Sydev's Gate of Greatness</span> is a sanctuary for hunters 
                  who refuse to remain at E-Rank.
                </p>
                <p className="font-body text-lg text-muted-foreground leading-relaxed">
                  Founded in December 2025, our community has grown from a small group of Solo Leveling fans 
                  into a thriving guild of hunters. We share a common goal: to level up together, support each other, 
                  and experience the thrill of rising through the ranks.
                </p>
              </div>

              {/* Mission & System */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="p-8 rounded-2xl bg-card border border-border">
                  <h3 className="font-display text-xl text-primary mb-4">OUR MISSION</h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    To create an elite community of hunters who support each other, 
                    share knowledge, and rise through the ranks together. From E-Rank 
                    to Shadow Monarch, every hunter has a path to greatness.
                  </p>
                </div>
                <div className="p-8 rounded-2xl bg-card border border-border">
                  <h3 className="font-display text-xl text-primary mb-4">THE SYSTEM</h3>
                  <p className="font-body text-muted-foreground leading-relaxed">
                    Like the legendary System that empowers Sung Jin-Woo, our server 
                    provides quests, ranks, and rewards for active hunters. Level up 
                    through participation and claim your place among the elite.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote */}
            <blockquote className="p-8 md:p-12 rounded-3xl bg-card-gradient border border-primary/30 gate-glow-intense mb-16 text-center">
              <p className="font-display text-3xl md:text-4xl text-primary text-glow mb-4">
                "I alone level up."
              </p>
              <footer className="font-body text-xl text-muted-foreground">
                — But together, we rise
              </footer>
            </blockquote>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              <div className="p-6 rounded-xl bg-card border border-border text-center">
                <p className="font-display text-4xl text-primary text-glow-subtle">82+</p>
                <p className="font-body text-sm text-muted-foreground">Active Hunters</p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border text-center">
                <p className="font-display text-4xl text-primary text-glow-subtle">6</p>
                <p className="font-body text-sm text-muted-foreground">Hunter Classes</p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border text-center">
                <p className="font-display text-4xl text-primary text-glow-subtle">12+</p>
                <p className="font-body text-sm text-muted-foreground">Rank Tiers</p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border text-center">
                <p className="font-display text-4xl text-primary text-glow-subtle">2025</p>
                <p className="font-body text-sm text-muted-foreground">Founded</p>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center">
              <h3 className="font-display text-2xl text-foreground mb-4">Ready to begin your journey?</h3>
              <p className="font-body text-muted-foreground mb-8">
                The Gate is open. Will you answer the call?
              </p>
              <Button
                size="lg"
                className="font-display text-lg px-8 py-6 gate-glow-intense bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => window.open(DISCORD_INVITE, '_blank')}
              >
                ENTER THE GATE
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
