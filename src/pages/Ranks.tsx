import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ranks = [
  { name: "E-RANK", color: "bg-rank-e", description: "Newly awakened hunter. The beginning of your journey.", glow: "shadow-[0_0_30px_hsl(0,70%,55%,0.4)]", perks: ["Access to general channels", "Basic hunter privileges"] },
  { name: "D-RANK", color: "bg-rank-d", description: "Proven in combat. You've shown dedication.", glow: "shadow-[0_0_30px_hsl(25,90%,55%,0.4)]", perks: ["Image permissions", "Voice chat access"] },
  { name: "C-RANK", color: "bg-rank-c", description: "Skilled warrior. Recognized by peers.", glow: "shadow-[0_0_30px_hsl(45,100%,55%,0.4)]", perks: ["Custom nickname colors", "Priority support"] },
  { name: "B-RANK", color: "bg-rank-b", description: "Elite hunter. A force to be reckoned with.", glow: "shadow-[0_0_30px_hsl(145,60%,45%,0.4)]", perks: ["Exclusive channels", "Event participation"] },
  { name: "A-RANK", color: "bg-rank-a", description: "Master of the craft. Few reach this level.", glow: "shadow-[0_0_30px_hsl(210,90%,55%,0.4)]", perks: ["Leadership opportunities", "Mentor role"] },
  { name: "S-RANK", color: "bg-rank-s", description: "National level hunter. The elite of the elite.", glow: "shadow-[0_0_30px_hsl(280,70%,60%,0.4)]", perks: ["VIP status", "All privileges"] },
];

const specialRanks = [
  { name: "KNIGHT", description: "Guardian of the community. Staff member.", icon: "🛡️" },
  { name: "ELITE KNIGHT", description: "Trusted protector. Senior staff.", icon: "⚔️" },
  { name: "SHADOW ARMY", description: "Sworn to the Monarch. Inner circle.", icon: "👥" },
  { name: "SHADOW LEVELLER", description: "Walking the path of shadows. YouTube member.", icon: "📈" },
  { name: "SHADOW MONARCH", description: "Ruler of the shadows. Top tier member.", icon: "👑" },
  { name: "THE SHADOW RULER", description: "Supreme authority. Server owner.", icon: "🌑" },
];

const RanksPage = () => {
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
              <span className="text-sm font-body text-muted-foreground">PROGRESSION SYSTEM</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              <span className="text-glow text-primary">HUNTER</span>
              <span className="text-foreground"> RANKS</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Rise through the ranks by being active, helping others, and proving your worth.
              Each rank brings new privileges and recognition within the community.
            </p>
          </div>

          {/* Main ranks */}
          <div className="mb-20">
            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">Standard Ranks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ranks.map((rank, index) => (
                <div
                  key={rank.name}
                  className={`relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 card-hover ${rank.glow}`}
                >
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-full ${rank.color} flex items-center justify-center`}>
                    <span className="font-display text-2xl font-bold text-background">
                      {rank.name.charAt(1)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-center text-foreground mb-2">
                    [{rank.name}]
                  </h3>
                  <p className="font-body text-center text-muted-foreground mb-6">
                    {rank.description}
                  </p>
                  <div className="space-y-2">
                    <p className="font-display text-xs text-primary text-center">PERKS</p>
                    {rank.perks.map((perk) => (
                      <p key={perk} className="font-body text-sm text-muted-foreground text-center">
                        • {perk}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Special ranks */}
          <div>
            <div className="relative mb-12">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-primary/20" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-6 py-2 bg-background font-display text-sm text-primary border border-primary/30 rounded-full gate-glow">
                  SHADOW PATH
                </span>
              </div>
            </div>

            <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">Special Ranks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specialRanks.map((rank) => (
                <div
                  key={rank.name}
                  className="relative p-8 rounded-2xl bg-card border border-primary/20 hover:border-primary/50 card-hover gate-glow"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-shadow-purple flex items-center justify-center text-3xl">
                    {rank.icon}
                  </div>
                  <h3 className="font-display text-lg font-bold text-center text-primary mb-2">
                    [{rank.name}]
                  </h3>
                  <p className="font-body text-center text-muted-foreground">
                    {rank.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RanksPage;
