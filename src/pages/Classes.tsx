import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft, Flame, Heart, Target, Sword, Skull, Shield } from "lucide-react";

const classes = [
  {
    name: "MAGE",
    icon: Flame,
    color: "from-blue-500 to-cyan-400",
    textColor: "text-blue-400",
    borderColor: "border-blue-500/30",
    bgGlow: "shadow-[0_0_40px_hsl(200,100%,50%,0.2)]",
    description: "Masters of arcane power, wielding devastating magical attacks.",
    lore: "Mages channel the raw energy of mana to unleash powerful spells. In the world of hunters, they are the heavy artillery — capable of clearing entire dungeons with their area attacks. However, their power comes at the cost of physical fragility.",
    strengths: ["High damage output", "Area of effect attacks", "Elemental mastery"],
    weaknesses: ["Low defense", "Mana dependent", "Requires positioning"],
  },
  {
    name: "HEALER",
    icon: Heart,
    color: "from-pink-500 to-rose-400",
    textColor: "text-pink-400",
    borderColor: "border-pink-500/30",
    bgGlow: "shadow-[0_0_40px_hsl(330,80%,50%,0.2)]",
    description: "Sacred guardians who restore vitality and protect allies.",
    lore: "Healers are the backbone of any raid party. Their ability to restore health and remove debuffs makes them invaluable. The best healers can even resurrect fallen hunters — a power that has saved countless raids from failure.",
    strengths: ["Party sustain", "Debuff removal", "Revival abilities"],
    weaknesses: ["Low damage", "Primary target", "Team dependent"],
  },
  {
    name: "RANGER",
    icon: Target,
    color: "from-orange-500 to-amber-400",
    textColor: "text-orange-400",
    borderColor: "border-orange-500/30",
    bgGlow: "shadow-[0_0_40px_hsl(30,90%,50%,0.2)]",
    description: "Precision strikers who never miss their mark.",
    lore: "Rangers combine keen eyesight with supernatural agility. They excel at taking down enemies from a distance before they can pose a threat. Master rangers can hit targets invisible to ordinary hunters.",
    strengths: ["Long range", "Critical hits", "Trap mastery"],
    weaknesses: ["Close combat vulnerability", "Limited AOE", "Ammo management"],
  },
  {
    name: "FIGHTER",
    icon: Sword,
    color: "from-green-500 to-emerald-400",
    textColor: "text-green-400",
    borderColor: "border-green-500/30",
    bgGlow: "shadow-[0_0_40px_hsl(145,70%,40%,0.2)]",
    description: "Martial experts who dominate in close combat.",
    lore: "Fighters are the most versatile class, excelling in all forms of physical combat. They can adapt to any situation with their wide arsenal of techniques. Many of the world's top-ranked hunters are fighters.",
    strengths: ["Balanced stats", "Combo attacks", "Adaptability"],
    weaknesses: ["Jack of all trades", "No specialty", "Resource intensive"],
  },
  {
    name: "ASSASSIN",
    icon: Skull,
    color: "from-purple-500 to-violet-400",
    textColor: "text-purple-400",
    borderColor: "border-purple-500/30",
    bgGlow: "shadow-[0_0_40px_hsl(270,70%,50%,0.2)]",
    description: "Silent killers who strike from the shadows.",
    lore: "Assassins are masters of stealth and single-target elimination. They can slip past any defense and deliver devastating critical strikes. The Shadow Monarch himself embodies the ultimate form of this class.",
    strengths: ["Stealth", "Burst damage", "Boss killing"],
    weaknesses: ["Squishy", "Skill dependent", "Poor sustain"],
  },
  {
    name: "TANKER",
    icon: Shield,
    color: "from-teal-500 to-cyan-400",
    textColor: "text-teal-400",
    borderColor: "border-teal-500/30",
    bgGlow: "shadow-[0_0_40px_hsl(180,70%,40%,0.2)]",
    description: "Unbreakable walls that protect their party.",
    lore: "Tankers are the shield that stands between monsters and their allies. Their incredible defense and threat generation make them essential for raid content. A good tank can solo content that would destroy other classes.",
    strengths: ["High defense", "Threat control", "Crowd control"],
    weaknesses: ["Low damage", "Slow", "Party dependent"],
  },
];

const ClassesPage = () => {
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
              <span className="text-sm font-body text-muted-foreground">CHOOSE YOUR PATH</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              <span className="text-foreground">HUNTER </span>
              <span className="text-glow text-primary">CLASSES</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Every hunter has a specialization. Choose your class and define your role in the battlefield.
              Each class has unique strengths and playstyles.
            </p>
          </div>

          {/* Classes */}
          <div className="space-y-8">
            {classes.map((hunterClass, index) => {
              const Icon = hunterClass.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={hunterClass.name}
                  className={`relative p-8 md:p-12 rounded-3xl bg-card border ${hunterClass.borderColor} ${hunterClass.bgGlow}`}
                >
                  <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-center`}>
                    {/* Icon */}
                    <div className="flex-shrink-0">
                      <div className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${hunterClass.color} flex items-center justify-center`}>
                        <Icon className="w-16 h-16 text-background" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 text-center md:text-left">
                      <h2 className={`font-display text-3xl md:text-4xl font-bold mb-3 ${hunterClass.textColor}`}>
                        [{hunterClass.name}]
                      </h2>
                      <p className="font-body text-xl text-foreground mb-4">
                        {hunterClass.description}
                      </p>
                      <p className="font-body text-muted-foreground mb-6 leading-relaxed">
                        {hunterClass.lore}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-background/50">
                          <p className="font-display text-sm text-green-400 mb-2">STRENGTHS</p>
                          <ul className="space-y-1">
                            {hunterClass.strengths.map((s) => (
                              <li key={s} className="font-body text-sm text-muted-foreground">+ {s}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-4 rounded-xl bg-background/50">
                          <p className="font-display text-sm text-red-400 mb-2">WEAKNESSES</p>
                          <ul className="space-y-1">
                            {hunterClass.weaknesses.map((w) => (
                              <li key={w} className="font-body text-sm text-muted-foreground">- {w}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ClassesPage;
