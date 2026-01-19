import { Flame, Heart, Target, Sword, Skull, Shield } from "lucide-react";

const classes = [
  {
    name: "MAGE",
    icon: Flame,
    color: "from-blue-500 to-cyan-400",
    textColor: "text-blue-400",
    borderColor: "border-blue-500/30",
    description: "Masters of arcane power, wielding devastating magical attacks.",
  },
  {
    name: "HEALER",
    icon: Heart,
    color: "from-pink-500 to-rose-400",
    textColor: "text-pink-400",
    borderColor: "border-pink-500/30",
    description: "Sacred guardians who restore vitality and protect allies.",
  },
  {
    name: "RANGER",
    icon: Target,
    color: "from-orange-500 to-amber-400",
    textColor: "text-orange-400",
    borderColor: "border-orange-500/30",
    description: "Precision strikers who never miss their mark.",
  },
  {
    name: "FIGHTER",
    icon: Sword,
    color: "from-green-500 to-emerald-400",
    textColor: "text-green-400",
    borderColor: "border-green-500/30",
    description: "Martial experts who dominate in close combat.",
  },
  {
    name: "ASSASSIN",
    icon: Skull,
    color: "from-purple-500 to-violet-400",
    textColor: "text-purple-400",
    borderColor: "border-purple-500/30",
    description: "Silent killers who strike from the shadows.",
  },
  {
    name: "TANKER",
    icon: Shield,
    color: "from-teal-500 to-cyan-400",
    textColor: "text-teal-400",
    borderColor: "border-teal-500/30",
    description: "Unbreakable walls that protect their party.",
  },
];

const HunterClasses = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full border border-primary/30 bg-card/50">
            <span className="text-sm font-body text-muted-foreground">CHOOSE YOUR PATH</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">HUNTER </span>
            <span className="text-glow text-primary">CLASSES</span>
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Every hunter has a specialization. Choose your class and define your role in the battlefield.
          </p>
        </div>

        {/* Classes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((hunterClass, index) => {
            const Icon = hunterClass.icon;
            return (
              <div
                key={hunterClass.name}
                className={`group relative p-8 rounded-2xl bg-card-gradient border ${hunterClass.borderColor} hover:border-opacity-100 card-hover overflow-hidden`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background glow effect */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${hunterClass.color} opacity-10 blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Icon */}
                <div className={`relative w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${hunterClass.color} flex items-center justify-center`}>
                  <Icon className="w-8 h-8 text-background" />
                </div>

                {/* Content */}
                <h3 className={`font-display text-2xl font-bold mb-3 ${hunterClass.textColor}`}>
                  [{hunterClass.name}]
                </h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {hunterClass.description}
                </p>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${hunterClass.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HunterClasses;
