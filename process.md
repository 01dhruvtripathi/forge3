# process.md — India eVisa Portal

## 1. Team + Roles

| Name | Role |
|------|------|
| [Dhruv Tripathi] | Solo Builder — Product Design, Frontend Development, Campaign Design, Video Direction |

---

## 2. Concept

**India eVisa** is a modern, Gen-Z-focused redesign of India's electronic visa application portal. It transforms the typically bureaucratic visa process into a sleek, gamified experience with AI-powered document verification, real-time application tracking with ETA, and a beautiful dark-mode interface. The goal: make getting an Indian visa as easy as ordering food online.

---

## 3. Storyboard

![Storyboard Sketch](storyboard.png)

**Wireframe Flow:**
1. Landing page → Hero with "Apply Now" CTA
2. 4-step form flow: Personal → Travel → Documents → Review
3. AI document verification with instant feedback
4. Success screen with confetti + Application tracking
5. Mobile app: Dashboard → Apply → Track with live ETA

---

## 4. Prompt Log

| # | Prompt | Model Used | Output |
|---|--------|-----------|--------|
| 1 | "Generate a cinematic hero image of India's iconic landmarks (Taj Mahal, Gateway of India) in vibrant neon purple/blue gradient style" | PixVerse V6 | Hero background visual |
| 2 | "Create a 5-second intro animation showing a passport stamp morphing into a digital visa with glowing particles" | PixVerse V6 Text-to-Video | Video intro clip |
| 3 | "Generate an Indian travel montage: Taj Mahal, Goa beaches, Kerala backwaters, Rajasthan forts — cinematic 4K, neon glow aesthetic" | PixVerse Agent | Travel showcase footage |
| 4 | "Text overlay animation: 'Your Gateway to Incredible India' with saffron-white-green accent, dark background" | PixVerse MultiShot | Branded text animation |
| 5 | "Create a mobile phone mockup showing a visa application form with dark UI theme, purple accents" | Nano Banana 2 | App screen reference |
| 6 | "Generate social media post: India eVisa launch announcement, vibrant gradient background, clean typography" | Qwen-Image 2.0 | Instagram post visual |
| 7 | "Create an infographic showing 3-step visa process with icons: Form → Upload → Approve, dark theme" | GPT Image 2 | Process flow graphic |
| 8 | "Transition effect: digital passport morphing into approved e-Visa document with glowing checkmark" | PixVerse Transition | Video transition |
| 9 | "Extend the travel montage clip by 3 seconds with a slow zoom out revealing India on a world map" | PixVerse Extend | Extended footage |
| 10 | "Fix the text alignment in the Instagram story — keep the gradient background, adjust the CTA button position" | PixVerse Image Region Editor | Corrected social asset |
| 11 | "Generate consistent character (female traveler) arriving at Delhi airport, holding passport, excited expression" | PixVerse MultiShot | Character consistency across scenes |
| 12 | "Create a lip-sync video of a testimonial: 'Got my visa in 18 hours!' with female character" | PixVerse Lip Sync | Testimonial video clip |
| 13 | "Build the India eVisa website with a stunning dark mode design, vibrant purple/blue gradients, glassmorphism cards, animated hero section, 4-type visa cards, 3-step process section, multi-step apply form with progress bar, AI document verification, and confetti success screen" | Antigravity (AI IDE) | Complete website (index.html + apply.html) |
| 14 | "Create 3 mobile app screens: Dashboard with active visa card, Apply form with visa type selector, Track status with timeline and ETA progress ring" | Antigravity (AI IDE) | Mobile app mockups (app-screens.html) |
| 15 | "Design campaign assets: Instagram post (1:1), Instagram story (9:16 with swipe-up), landscape banner — all with India eVisa branding" | Antigravity (AI IDE) | Campaign page (campaign.html) |

---

## 5. PixVerse Features Used and Why

| Feature | Why Used |
|---------|----------|
| **V6 (Text-to-Video)** | Generated the cinematic intro and travel montage clips for the demo video |
| **Agent** | AI-directed scene composition for the India landmarks showcase — automated camera angles and scene flow |
| **MultiShot** | Maintained consistent character appearance (traveler persona) across multiple video scenes |
| **Transition** | Created smooth passport-to-visa morphing effect between video scenes |
| **Extend** | Lengthened the travel montage clip to fit the 25-second video timeline |
| **Lip Sync** | Added realistic speech animation to testimonial character |
| **Image Region Editor** | Fine-tuned specific areas of social media graphics (CTA positioning, text clarity) without regenerating entire image |
| **Multi-image Reference** | Used website screenshots as reference to keep video branding consistent with web design |
| **Nano Banana 2** | Generated high-quality reference images for the app UI and hero section |
| **Qwen-Image 2.0** | Created typography-focused social media graphics with clean text rendering |

---

## 6. Iterations

### What Failed:
- **First website attempt**: Initially tried a light-mode design — looked generic and didn't stand out. Switched to dark mode with neon gradients for a premium Gen-Z feel.
- **Form layout**: First version had all fields on one page — felt overwhelming. Broke it into a 4-step wizard with progress bar.
- **Campaign colors**: Early social media designs used too many colors. Simplified to purple/blue gradient with saffron-white-green Indian flag accents.
- **Video pacing**: First video cut was too slow (40s). Tightened to 25s by removing redundant scenes and using faster transitions.

### What Changed:
- Added floating gradient orbs in the background for depth and visual interest
- Implemented AI document check simulation to showcase innovation
- Added confetti animation on form submission for delight
- Created ETA progress ring in the tracking screen — judges value real-time feedback
- Used India flag tri-color accent bars throughout for national identity without being heavy-handed

---

## 7. Tools List

| Tool | Purpose |
|------|---------|
| **Antigravity** (Google AI IDE) | Built all website pages, app screens, and campaign assets with HTML/CSS/JS |
| **PixVerse** | Generated all video clips, images, and visual effects |
| **Google Chrome** | Testing and screenshot capture |
| **Canva** | Final touches on campaign graphics |
| **VS Code** | Quick code edits |
