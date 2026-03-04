# Yougency Motion & Navigation System Reference

## 1) Architecture Overview
- Core smooth scroll engine: `Lenis` in `frontend/src/App.tsx`.
- Section choreography engine: `GSAP + ScrollTrigger` in `frontend/src/App.tsx` and section components.
- Motion composition pattern:
  - `pin + scrub` for cinematic handoff between major sections.
  - `fromTo reveal` for micro-entrance and depth transitions.
  - Local component effects for special interactions (hero video popup, gyroscope reveal, orbit testimony).

## 2) Section Sequence (Current)
1. Hero
2. Highlights Carousel
3. Ecosystem (horizontal pinned section)
4. Selected Partners
5. The Brains (Team)
6. Testimony (orbital/globe motion)
7. Brand / Company Profile
8. Interactive Reveal
9. Footer

## 3) Active Motion Timelines

### 3.1 Ecosystem Horizontal
- File: `frontend/src/components/SubBrands.tsx`
- Behavior:
  - `pin: true`, horizontal `x` translation tied to scroll.
  - `end` computed from `scrollWidth - viewport`.
  - `scrub: 1` for smooth handoff to next vertical section.
- Notes:
  - Safe cleanup only for local tween/tilt instance (does not kill global triggers).

### 3.2 Selected Partners -> The Brains
- File: `frontend/src/App.tsx`
- Timeline:
  - Trigger: `.section-clients`
  - Pin section during transition.
  - `.motion-zoom` scale up strongly + fade/blur out.
  - `.section-teams .motion-enter` fades/lifts in.
- Purpose: cinematic center-focus transition.

### 3.3 The Brains -> Testimony
- File: `frontend/src/App.tsx`
- Timeline:
  - Trigger: `.section-teams`
  - Pin + scrub.
  - Team scales/fades out.
  - Testimony enters with fade + scale + slight 3D correction.

### 3.4 Testimony -> Brand Profile
- File: `frontend/src/App.tsx`
- Timeline:
  - Trigger: `.section-testimony`
  - Pin + scrub.
  - Testimony shifts horizontal out.
  - Brand profile enters from opposite side with blur cleanup.

### 3.5 Brand Depth + Parallax
- Files:
  - `frontend/src/App.tsx`
  - `frontend/src/components/BrandInfo.tsx`
- Behavior:
  - `.motion-unique` depth reveal (y + rotateX + blur to sharp).
  - `.brand-left` and `.brand-right` move opposite directions for stronger parallax feel.

### 3.6 Interactive Reveal Entrance
- File: `frontend/src/App.tsx`
- Behavior:
  - `.motion-final-enter` scales up from lower opacity/brightness and saturates into final vibrant state.

## 4) Special Interaction Systems

### 4.1 Hero Video Popup
- File: `frontend/src/components/Hero.tsx`
- Behavior:
  - Video click opens controlled popup window.
  - Main page stays active.
  - Video playback resumes on `focus`/`visibilitychange`.

### 4.2 Highlights Popup + Lazy Optimization
- File: `frontend/src/components/HighlightsCarousel.tsx`
- Behavior:
  - External media opens in popup.
  - Active and near-active slides load video.
  - Others fallback to thumbnail/placeholder for lighter load.

### 4.3 Interactive Reveal Gyroscope
- File: `frontend/src/components/InteractiveReveal.tsx`
- Behavior:
  - Desktop: mouse/touch pointer mask tracking.
  - Mobile: gyroscope-based mask target.
  - iOS permission fallback via explicit `Enable Motion` button.
- Sensitivity:
  - Controlled by `sensitivity` constant in component.
  - Smoothing controlled by interpolation factor in RAF loop.

## 5) Content Management Data Contract
- Storage table: `landing_page_config`
- Section key: `content_management`
- Primary hero object:
```json
{
  "hero": {
    "video": "string",
    "video_link": "string",
    "cta": "string",
    "cta_text": "string",
    "headline_main": "string",
    "sub_headline_1": "string",
    "sub_headline_2": "string",
    "views_label": "string",
    "headline": "legacy optional string"
  }
}
```

## 6) Owner Dashboard Mapping
- File: `order-form/agency-dashboard.html`
- Hero fields:
  - `hero-video`
  - `hero-video-link`
  - `hero-cta-text`
  - `hero-cta`
  - `hero-headline-main`
  - `hero-sub-headline-1`
  - `hero-sub-headline-2`
  - `hero-views-label`

## 7) Styling Guidelines
- Keep motion hierarchy clear:
  - 1 major transition per section handoff.
  - Micro reveals for readability, not spectacle overload.
- Preserve text readability over media:
  - Use overlay gradients and controlled blur.
  - Keep CTA contrast high.
- Avoid abrupt trigger jumps:
  - Use `scrub` for continuity.
  - Align `start/end` values to section heights.

## 8) Performance Guardrails
- Prefer `preload="metadata"` for large videos.
- Use lazy strategy for off-screen media.
- Avoid global `ScrollTrigger.getAll().kill()` in component cleanup.
- Validate mobile with throttled CPU/network before release.

## 9) Quick Tuning Cheatsheet
- Faster section transitions:
  - Lower pinned `end` distance in timelines.
- Stronger zoom drama:
  - Increase `scale` values in `.motion-zoom`/team transitions.
- Softer motion:
  - Increase `scrub` value and reduce translation/rotation amplitudes.
- More gyroscope sensitivity:
  - Increase `sensitivity` in `InteractiveReveal.tsx`.
