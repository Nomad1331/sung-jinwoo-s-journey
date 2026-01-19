const ranks = [
  { name: "E-RANK", color: "bg-rank-e", description: "Newly awakened hunter", glow: "shadow-[0_0_20px_hsl(0,70%,55%,0.5)]" },
  { name: "D-RANK", color: "bg-rank-d", description: "Proven in combat", glow: "shadow-[0_0_20px_hsl(25,90%,55%,0.5)]" },
  { name: "C-RANK", color: "bg-rank-c", description: "Skilled warrior", glow: "shadow-[0_0_20px_hsl(45,100%,55%,0.5)]" },
  { name: "B-RANK", color: "bg-rank-b", description: "Elite hunter", glow: "shadow-[0_0_20px_hsl(145,60%,45%,0.5)]" },
  { name: "A-RANK", color: "bg-rank-a", description: "Master of the craft", glow: "shadow-[0_0_20px_hsl(210,90%,55%,0.5)]" },
  { name: "S-RANK", color: "bg-rank-s", description: "National level hunter", glow: "shadow-[0_0_20px_hsl(280,70%,60%,0.5)]" },
];

const specialRanks = [
  { name: "KNIGHT", description: "Guardian of the community" },
  { name: "ELITE KNIGHT", description: "Trusted protector" },
  { name: "SHADOW ARMY", description: "Sworn to the Monarch" },
  { name: "SHADOW LEVELLER", description: "Walking the path of shadows" },
  { name: "SHADOW MONARCH", description: "Ruler of the shadows" },
  { name: "THE SHADOW RULER", description: "Supreme authority" },
];

const RankSystem = () => {
  return (
    <section id="ranks" className="py-24 bg-gate-gradient">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/30 bg-card/50">
            <span className="text-sm font-body text-muted-foreground">PROGRESSION SYSTEM</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-glow text-primary">HUNTER</span>
            <span className="text-foreground"> RANKS</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Rise through the ranks by being active, helping others, and proving your worth.
            Each rank brings new privileges and recognition.
          </p>
        </div>

        {/* Main ranks */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {ranks.map((rank, index) => (
            <div
              key={rank.name}
              className={`relative group p-6 rounded-xl bg-card-gradient border border-border hover:border-primary/50 card-hover cursor-pointer ${rank.glow}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rank indicator */}
              <div className={`w-12 h-12 mx-auto mb-4 rounded-full ${rank.color} flex items-center justify-center`}>
                <span className="font-display text-lg font-bold text-background">
                  {rank.name.charAt(1)}
                </span>
              </div>
              <h3 className="font-display text-sm font-bold text-center text-foreground mb-2">
                [{rank.name}]
              </h3>
              <p className="font-body text-xs text-center text-muted-foreground">
                {rank.description}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="relative my-16">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-primary/20" />
          </div>
          <div className="relative flex justify-center">
            <span className="px-6 py-2 bg-background font-display text-sm text-primary border border-primary/30 rounded-full">
              SHADOW PATH
            </span>
          </div>
        </div>

        {/* Special ranks */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {specialRanks.map((rank, index) => (
            <div
              key={rank.name}
              className="relative p-6 rounded-xl bg-card border border-primary/20 hover:border-primary/50 card-hover gate-glow cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-shadow-purple flex items-center justify-center">
                <span className="font-display text-lg">⚔</span>
              </div>
              <h3 className="font-display text-xs font-bold text-center text-primary mb-2">
                [{rank.name}]
              </h3>
              <p className="font-body text-xs text-center text-muted-foreground">
                {rank.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RankSystem;
