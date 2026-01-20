# Changelog

All notable changes to the Gate of Greatness website will be documented in this file.

---

## [0.3.0] - 2026-01-20

### Added
- **Leveling System Showcase Page**
  - New `/leveling-system` route featuring Sydev's official Quest & Habit Tracker app
  - Creative screenshot display with gradient frame and corner decorations
  - Floating XP/Level-up notification badges
  - Features grid showcasing Quests, Habits, Gates, Rank System, Goal Tracking, Level Up
  - Multiple CTAs linking to `https://sololevelling-app.vercel.app/`

- **Special Hero Button**
  - Added prominent "TRY THE LEVELING SYSTEM" button on home hero
  - Animated shimmer gradient effect (purple-blue to cyan)
  - Intense glow shadow effect for maximum visibility
  - Links to dedicated showcase page

### Technical
- Added `shimmer` keyframe animation for gradient button effects
- Created `LevelingSystem.tsx` page component
- Added route for `/leveling-system` in App.tsx
- Captured and saved screenshot of the Leveling System app

---

## [0.2.0] - 2026-01-19

### Added
- **Multi-Page Architecture**
  - Created dedicated pages: Home, Ranks, Classes, Community, About
  - Implemented React Router navigation between pages
  - Added back navigation links on all pages
  
- **Live Discord Integration**
  - Added `useDiscordWidget` hook for real-time Discord stats
  - Displays live online member count from Discord widget API
  - Shows active member avatars with status indicators
  - Auto-refreshes every 60 seconds
  
- **Community Page**
  - Live Discord stats with member avatars
  - YouTube channel link
  - Instagram coming soon placeholder
  - Platform status indicators

- **Enhanced Pages**
  - Ranks page with detailed perks for each rank
  - Classes page with lore, strengths, and weaknesses
  - About page with community story and mission

### Changed
- Updated Discord invite link to `https://discord.gg/Yv9WbzeWcy`
- Updated YouTube link to `https://www.youtube.com/@Sydevvv`
- Refactored Navbar for multi-page navigation with active states
- Simplified home page with feature preview cards
- Hero section now shows live online count

### Technical
- Created centralized `useDiscordWidget.ts` hook
- Added Discord server ID constant: `1445843089213362248`
- All social links now use centralized constants

---

## [0.1.0] - 2026-01-19

### Added
- **Initial Project Setup**
  - Created PROJECT_CONTEXT.md with full community documentation
  - Created CHANGELOG.md for tracking changes
  
- **Design System**
  - Implemented Solo Leveling themed dark color palette
  - Added custom CSS variables for gate glow effects, shadow energy
  - Created cyan/blue accent colors matching Shadow Monarch aesthetic
  - Added custom animations: float, pulse-glow, gate-shimmer, particle-rise
  
- **Components Created**
  - `HeroSection` - Epic gate portal with animated effects
  - `RankSystem` - Visual hunter rank progression display
  - `HunterClasses` - Showcase of all hunter class types
  - `FeaturesPreview` - Quick feature overview cards
  - `SocialLinks` - Platform hub for Discord, YouTube, Instagram
  - `Footer` - Themed footer with community branding
  - `Navbar` - Responsive navigation with mobile menu
  
- **Pages**
  - Updated Index page with full landing experience
  
- **Assets**
  - Generated hero gate portal image

### SEO & Meta
- Updated index.html with proper title, description, and meta tags
- Added Open Graph and Twitter card meta tags
- Added Solo Leveling themed keywords

---

## Future Plans
- [ ] Add member spotlight section
- [ ] Implement rank leaderboard with live Discord data
- [ ] Add news/updates feed from Discord announcements
- [ ] Create individual hunter class detail pages
- [ ] Add more animated particle effects
- [ ] Add community events calendar
- [ ] Add gallery section for community art
- [ ] Implement "The System" style quest popup animations
