import { useQuery } from "@tanstack/react-query";

interface DiscordWidget {
  id: string;
  name: string;
  instant_invite: string;
  presence_count: number;
  members: Array<{
    id: string;
    username: string;
    avatar_url: string;
    status: string;
  }>;
}

const DISCORD_SERVER_ID = "1445843089213362248";

export const useDiscordWidget = () => {
  return useQuery<DiscordWidget>({
    queryKey: ["discord-widget"],
    queryFn: async () => {
      const response = await fetch(
        `https://discord.com/api/guilds/${DISCORD_SERVER_ID}/widget.json`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch Discord widget");
      }
      return response.json();
    },
    refetchInterval: 60000, // Refresh every minute
    staleTime: 30000,
  });
};

export const DISCORD_INVITE = "https://discord.gg/Yv9WbzeWcy";
export const YOUTUBE_URL = "https://www.youtube.com/@Sydevvv";
