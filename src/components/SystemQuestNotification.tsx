import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Swords, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "gog_quest_notification_shown";

const SystemQuestNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  useEffect(() => {
    // Check if notification has been shown before
    const hasBeenShown = localStorage.getItem(STORAGE_KEY);
    if (!hasBeenShown) {
      // Show notification after a short delay for dramatic effect
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setIsAccepted(true);
    localStorage.setItem(STORAGE_KEY, "true");
    setTimeout(() => {
      setIsVisible(false);
    }, 800);
  };

  const handleDecline = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={handleDecline}
          />

          {/* Quest Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ 
              opacity: 0, 
              scale: isAccepted ? 1.1 : 0.8, 
              y: isAccepted ? -100 : 50,
            }}
            transition={{ 
              type: "spring", 
              damping: 20, 
              stiffness: 300,
            }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md"
          >
            {/* Outer glow */}
            <div className="absolute -inset-4 bg-gradient-to-r from-accent via-cyan-400 to-primary opacity-30 blur-2xl rounded-3xl animate-pulse" />
            
            {/* Quest Card */}
            <div className="relative bg-gradient-to-b from-card via-card to-background border-2 border-accent/60 rounded-xl overflow-hidden shadow-2xl shadow-accent/20">
              {/* Header with glow line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
              
              {/* Close button */}
              <button
                onClick={handleDecline}
                className="absolute top-3 right-3 p-1 text-muted-foreground hover:text-foreground transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="p-6 pt-8">
                {/* Quest Type Badge */}
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center justify-center gap-2 mb-4"
                >
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/50" />
                  <span className="text-xs font-bold tracking-[0.3em] text-accent uppercase">
                    System Quest
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/50" />
                </motion.div>

                {/* Quest Icon */}
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", damping: 12 }}
                  className="flex justify-center mb-4"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-accent/30 blur-xl rounded-full" />
                    <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-accent via-cyan-500 to-primary p-[2px]">
                      <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                        <Swords className="w-8 h-8 text-accent" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Quest Title */}
                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center text-2xl md:text-3xl font-bold text-foreground mb-3"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  Arise, Hunter
                </motion.h2>

                {/* Quest Description */}
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center text-muted-foreground mb-6 leading-relaxed"
                  style={{ fontFamily: "'Cinzel', serif" }}
                >
                  You have been chosen. The <span className="text-accent font-semibold">Gate of Greatness</span> beckons. 
                  Will you accept the System's power and begin your journey to become a{" "}
                  <span className="text-accent font-semibold">Shadow Monarch</span>?
                </motion.p>

                {/* Rewards Section */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6"
                >
                  <div className="text-xs text-muted-foreground mb-2 tracking-wider">REWARDS</div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-accent">▸</span>
                    <span className="text-foreground">Access to the Hunter Community</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1">
                    <span className="text-accent">▸</span>
                    <span className="text-foreground">Rank Progression Knowledge</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm mt-1">
                    <span className="text-accent">▸</span>
                    <span className="text-foreground">The Leveling System</span>
                  </div>
                </motion.div>

                {/* Buttons */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex gap-3"
                >
                  <Button
                    variant="ghost"
                    className="flex-1 border border-muted-foreground/30 text-muted-foreground hover:text-foreground hover:border-foreground/50"
                    onClick={handleDecline}
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    Decline
                  </Button>
                  <Button
                    className="flex-1 bg-gradient-to-r from-accent via-cyan-500 to-primary hover:shadow-lg hover:shadow-accent/30 transition-all group"
                    onClick={handleAccept}
                    style={{ fontFamily: "'Cinzel', serif" }}
                  >
                    Accept
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </div>

              {/* Footer glow line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
              
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/50 rounded-tl-lg" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/50 rounded-tr-lg" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/50 rounded-bl-lg" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/50 rounded-br-lg" />
            </div>

            {/* Accepted animation */}
            <AnimatePresence>
              {isAccepted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="text-4xl font-bold text-accent" style={{ fontFamily: "'Cinzel', serif", textShadow: '0 0 30px hsl(var(--accent))' }}>
                    QUEST ACCEPTED
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SystemQuestNotification;
