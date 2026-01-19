import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Users, MessageCircle, Youtube, Wifi, WifiOff } from "lucide-react";
import { useDiscordWidget, DISCORD_INVITE, YOUTUBE_URL } from "@/hooks/useDiscordWidget";

const CommunityPage = () => {
  const { data: discordData, isLoading, isError } = useDiscordWidget();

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
              <span className="text-sm font-body text-muted-foreground">JOIN THE HUNT</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-4">
              <span className="text-foreground">OUR </span>
              <span className="text-glow text-primary">COMMUNITY</span>
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with fellow hunters across multiple platforms. We're expanding our reach to bring the Solo Leveling experience everywhere.
            </p>
          </div>

          {/* Live Discord Stats */}
          <div className="mb-16">
            <div className="p-8 md:p-12 rounded-3xl bg-card border border-primary/30 gate-glow">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                    <MessageCircle className="w-8 h-8 text-primary" />
                    <h2 className="font-display text-2xl font-bold text-foreground">Discord Server</h2>
                  </div>
                  <p className="font-body text-muted-foreground mb-6 max-w-md">
                    The heart of our community. Chat, participate in events, climb the ranks, and connect with fellow hunters.
                  </p>
                  <Button
                    size="lg"
                    className="font-display bg-primary text-primary-foreground hover:bg-primary/90 gate-glow-intense"
                    onClick={() => window.open(DISCORD_INVITE, '_blank')}
                  >
                    Join Discord Server
                  </Button>
                </div>

                {/* Live Stats */}
                <div className="flex-shrink-0">
                  {isLoading ? (
                    <div className="text-center p-8">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                      <p className="font-body text-muted-foreground">Loading live stats...</p>
                    </div>
                  ) : isError ? (
                    <div className="text-center p-8 rounded-2xl bg-background/50">
                      <WifiOff className="w-8 h-8 text-muted-foreground mx-auto mb-4" />
                      <p className="font-body text-muted-foreground">Unable to load live stats</p>
                      <p className="font-body text-xs text-muted-foreground/60">Widget may be disabled</p>
                    </div>
                  ) : discordData ? (
                    <div className="p-8 rounded-2xl bg-background/50 border border-border">
                      <div className="flex items-center gap-2 mb-6">
                        <Wifi className="w-4 h-4 text-green-500" />
                        <span className="font-body text-sm text-green-500">LIVE</span>
                      </div>
                      
                      <div className="text-center mb-6">
                        <p className="font-display text-5xl font-bold text-primary text-glow">
                          {discordData.presence_count}
                        </p>
                        <p className="font-body text-muted-foreground">hunters online</p>
                      </div>

                      {/* Online members preview */}
                      {discordData.members && discordData.members.length > 0 && (
                        <div>
                          <p className="font-display text-xs text-muted-foreground mb-3">ACTIVE HUNTERS</p>
                          <div className="flex flex-wrap gap-2 max-w-xs">
                            {discordData.members.slice(0, 8).map((member) => (
                              <div
                                key={member.id}
                                className="relative group"
                                title={member.username}
                              >
                                <img
                                  src={member.avatar_url}
                                  alt={member.username}
                                  className="w-10 h-10 rounded-full border-2 border-border"
                                />
                                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
                                  member.status === 'online' ? 'bg-green-500' :
                                  member.status === 'idle' ? 'bg-yellow-500' :
                                  member.status === 'dnd' ? 'bg-red-500' : 'bg-gray-500'
                                }`} />
                              </div>
                            ))}
                            {discordData.members.length > 8 && (
                              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                                <span className="font-body text-xs text-muted-foreground">
                                  +{discordData.members.length - 8}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Other Platforms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* YouTube */}
            <div className="p-8 rounded-2xl bg-card border border-red-500/30 hover:border-red-500/50 card-hover">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center">
                  <Youtube className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">YouTube</h3>
                  <span className="font-body text-xs text-green-500">ACTIVE</span>
                </div>
              </div>
              <p className="font-body text-muted-foreground mb-6">
                Watch Solo Leveling content, community highlights, and exclusive videos. Subscribe to stay updated!
              </p>
              <Button
                variant="outline"
                className="w-full font-display border-red-500/50 text-red-400 hover:bg-red-500/10"
                onClick={() => window.open(YOUTUBE_URL, '_blank')}
              >
                Subscribe on YouTube
              </Button>
            </div>

            {/* Instagram */}
            <div className="p-8 rounded-2xl bg-card border border-border opacity-70">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">Instagram</h3>
                  <span className="font-body text-xs text-muted-foreground">COMING SOON</span>
                </div>
              </div>
              <p className="font-body text-muted-foreground mb-6">
                Behind the scenes, community art, and more. Follow us for visual content and updates.
              </p>
              <Button
                variant="outline"
                className="w-full font-display"
                disabled
              >
                Coming Soon
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CommunityPage;
