const AboutSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-shadow-purple/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/30 bg-card/50">
              <span className="text-sm font-body text-muted-foreground">ABOUT US</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="text-glow text-primary">THE GATE</span>
              <span className="text-foreground"> AWAITS</span>
            </h2>
          </div>

          {/* Lore-style content */}
          <div className="space-y-8 text-center">
            <p className="font-body text-xl text-muted-foreground leading-relaxed">
              In a world where <span className="text-primary">Gates</span> appear without warning,
              only those with the will to grow stronger can survive. 
              <span className="text-primary"> Sydev's Gate of Greatness</span> is a sanctuary for hunters 
              who refuse to remain at E-Rank.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mt-12">
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-display text-lg text-primary mb-3">OUR MISSION</h3>
                <p className="font-body text-muted-foreground">
                  To create an elite community of hunters who support each other, 
                  share knowledge, and rise through the ranks together. From E-Rank 
                  to Shadow Monarch, every hunter has a path to greatness.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-display text-lg text-primary mb-3">THE SYSTEM</h3>
                <p className="font-body text-muted-foreground">
                  Like the legendary System that empowers Sung Jin-Woo, our server 
                  provides quests, ranks, and rewards for active hunters. Level up 
                  through participation and claim your place among the elite.
                </p>
              </div>
            </div>

            {/* Quote */}
            <blockquote className="mt-12 p-8 rounded-2xl bg-card-gradient border border-primary/30 gate-glow">
              <p className="font-display text-2xl md:text-3xl text-primary text-glow-subtle mb-4">
                "I alone level up."
              </p>
              <footer className="font-body text-muted-foreground">
                — But together, we rise
              </footer>
            </blockquote>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="font-display text-3xl text-primary text-glow-subtle">82+</p>
                <p className="font-body text-sm text-muted-foreground">Active Hunters</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="font-display text-3xl text-primary text-glow-subtle">6</p>
                <p className="font-body text-sm text-muted-foreground">Hunter Classes</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="font-display text-3xl text-primary text-glow-subtle">12+</p>
                <p className="font-body text-sm text-muted-foreground">Rank Tiers</p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="font-display text-3xl text-primary text-glow-subtle">2025</p>
                <p className="font-body text-sm text-muted-foreground">Founded</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
