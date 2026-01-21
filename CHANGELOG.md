# Changelog

All notable changes to the Gate of Greatness website will be documented in this file.

---

## [0.7.0] - 2026-01-21

### Added
- **Smooth Page Transitions with Framer Motion**
  - Implemented animated page transitions across all routes
  - Fade and slide effects for polished navigation experience
  - Uses AnimatePresence for proper exit animations

- **System Quest Notification Popup**
  - Solo Leveling-inspired quest window appears on first visit
  - Dramatic glowing borders and corner decorations
  - Accept/Decline buttons with "QUEST ACCEPTED" animation
  - Stores preference in localStorage to show only once
  - Features rewards preview and Shadow Monarch theming

### Fixed
- **Cinzel Font Not Applying**
  - Added `!important` to font-family declarations to ensure proper override
  - Extended font application to all text elements (p, span, a, button, etc.)
  - Font now consistently applies across preview and production

---

## [0.6.0] - 2026-01-21

### Added
- **Cinzel Font Throughout**
  - Replaced all fonts with elegant Cinzel typeface for a more regal, fantasy feel
  - Applied to body text and headings for consistent typography

- **Vercel SPA Routing Fix**
  - Added `vercel.json` with rewrites config for proper client-side routing
  - Fixes 404 errors when reloading on subpages (the SPA routing issue)

### Changed
- **Updated Leveling System Screenshots**
  - Replaced Hunter Rankings image with better leaderboard screenshot
  - Replaced Unlock Achievements image with full achievements grid view
  - Replaced Join Guilds image with Guild Hall screenshot

### Fixed
- **404 Error on Page Reload (Vercel)**
  - Issue: Refreshing any page except "/" showed a 404 NOT_FOUND error
  - Cause: Vercel was trying to serve static files for routes like `/leveling-system` instead of serving `index.html` for the SPA router
  - Fix: Created `vercel.json` with rewrite rule to serve `index.html` for all routes, letting React Router handle routing

---

## [0.5.0] - 2026-01-20

### Added
- **Leveling System Button in Navbar**
  - Added special "⚔️ Leveling System" button to main navigation bar
  - Prominent purple gradient with bevel effect and shadow glow
  - Stands out as the core feature with unique styling
  - Added to both desktop and mobile navigation menus
  - Smooth hover effects with scale and enhanced glow

### Changed
- **Leveling System Showcase Titles**
  - Removed duplicate h3 headings that repeated the boxed title
  - Made boxed badge titles larger (text-base md:text-lg) for better visibility
  - Changed badge text color to white with drop-shadow for high contrast
  - Changed badge icon color to white with drop-shadow for consistency
  - Badges now have full gradient background instead of semi-transparent

### Removed
- Removed the old hero button for Leveling System (now in navbar)
- Removed duplicate title rendering in FeatureShowcase component

### Technical
- Created `levelingButtonStyles` constant for consistent button styling
- Added proper z-index layering for bevel effect with before/after pseudo-elements
- Used gradient overlays for glossy bevel appearance

---

## [0.4.0] - 2026-01-20

### Added
- **Complete Leveling System Showcase Redesign**
  - Removed "Sydev's official project" — it's a community project, not Sydev's
  - Stunning alternating layout sections with text on one side, images on other
  - Creative stacked cards effect for image displays with rotation on hover
  - Glowing borders with animated shine effects on all screenshots
  - Decorative corner elements on all image frames
  - Per-feature unique gradient colors (cyan, purple, yellow, pink, etc.)

- **8 Feature Showcases with Real Screenshots**
  - Hunter Dashboard: Full profile view with stats radar chart (user uploaded)
  - Connect with Hunters: Friends list with duels feature (user uploaded)
  - Hunter Rankings: Global leaderboard with filters
  - Progress Analytics: XP tracking, weekly summaries, all-time stats
  - Unlock Achievements: 45+ achievements with mythic/legendary tiers
  - Reward Centre: Custom rewards system with credits
  - Join Guilds: Guild creation and team battles
  - Discord Integration: Slash commands and bot features

- **New Stats Bar Section**
  - Shows: 45+ Achievements, 6 Hunter Stats, E→S Rank Progression, ∞ Quests

- **Enhanced Visual Effects**
  - Dramatic radial gradient backgrounds
  - More floating particles
  - Hover glow amplification on all images
  - Shine sweep animation on image hover
  - Gradient text with drop-shadow effects

### Changed
- Hero section completely redesigned with larger typography
- Removed old single-image showcase, replaced with 8 alternating sections
- Updated CTA copy to "ENTER THE SYSTEM" and "BEGIN YOUR AWAKENING"
- Badge now shows "COMMUNITY PROJECT • LIVE NOW" instead of Sydev reference

### Technical
- Added 8 new screenshot assets for app features
- Created reusable `FeatureShowcase` component with flexible props
- Implemented stacked card CSS effect with transform rotations
- Added per-section custom gradient configurations

---

## [0.3.0] - 2026-01-20

### Added
- **Leveling System Showcase Page**
  - New `/leveling-system` route featuring the Quest & Habit Tracker app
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
