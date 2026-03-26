# AstroWind Component Reference

These are the pre-built AstroWind widget components available for use.
Import them in your page files and pass props to populate with real content.
Read the actual component source files for full details on available props.

## Announcement
- **File:** `src/components/widgets/Announcement.astro`
- **Props:** (read source file for details)

## BlogHighlightedPosts
- **File:** `src/components/widgets/BlogHighlightedPosts.astro`
- **Props:**
```typescript
export interface Props extends Widget {
  title?: string;
  linkText?: string;
  linkUrl?: string | URL;
  information?: string;
  postIds: string[];
}
```

## BlogLatestPosts
- **File:** `src/components/widgets/BlogLatestPosts.astro`
- **Props:**
```typescript
export interface Props extends Widget {
  title?: string;
  linkText?: string;
  linkUrl?: string | URL;
  information?: string;
  count?: number;
}
```

## Brands
- **File:** `src/components/widgets/Brands.astro`
- **Props:** (read source file for details)

## CallToAction
- **File:** `src/components/widgets/CallToAction.astro`
- **Props:**
```typescript
interface Props extends Widget {
  title?: string;
  subtitle?: string;
  tagline?: string;
  callToAction?: CallToAction;
  actions?: string | CallToAction[];
}
```

## Contact
- **File:** `src/components/widgets/Contact.astro`
- **Props:** (read source file for details)

## Content
- **File:** `src/components/widgets/Content.astro`
- **Props:** (read source file for details)

## FAQs
- **File:** `src/components/widgets/FAQs.astro`
- **Props:** (read source file for details)

## Features
- **File:** `src/components/widgets/Features.astro`
- **Props:** (read source file for details)

## Features2
- **File:** `src/components/widgets/Features2.astro`
- **Props:** (read source file for details)

## Features3
- **File:** `src/components/widgets/Features3.astro`
- **Props:** (read source file for details)

## Footer
- **File:** `src/components/widgets/Footer.astro`
- **Props:**
```typescript
export interface Props {
  links: Array<Links>;
  secondaryLinks: Array<Link>;
  socialLinks: Array<Link>;
  footNote?: string;
  theme?: string;
}
```

## Header
- **File:** `src/components/widgets/Header.astro`
- **Props:**
```typescript
export interface Props {
  id?: string;
  links?: Array<MenuLink>;
  actions?: Array<CallToAction>;
  isSticky?: boolean;
  isDark?: boolean;
  isFullWidth?: boolean;
  showToggleTheme?: boolean;
  showRssFeed?: boolean;
  position?: string;
}
```

## Hero
- **File:** `src/components/widgets/Hero.astro`
- **Props:** (read source file for details)

## Hero2
- **File:** `src/components/widgets/Hero2.astro`
- **Props:** (read source file for details)

## HeroText
- **File:** `src/components/widgets/HeroText.astro`
- **Props:**
```typescript
export interface Props {
  title?: string;
  subtitle?: string;
  tagline?: string;
  content?: string;
  callToAction?: string | CallToAction;
  callToAction2?: string | CallToAction;
}
```

## Note
- **File:** `src/components/widgets/Note.astro`
- **Props:**
```typescript
export interface Props {
  icon?: string;
  title?: string;
  description?: string;
}
```

## Pricing
- **File:** `src/components/widgets/Pricing.astro`
- **Props:** (read source file for details)

## Stats
- **File:** `src/components/widgets/Stats.astro`
- **Props:** (read source file for details)

## Steps
- **File:** `src/components/widgets/Steps.astro`
- **Props:** (read source file for details)

## Steps2
- **File:** `src/components/widgets/Steps2.astro`
- **Props:** (read source file for details)

## Testimonials
- **File:** `src/components/widgets/Testimonials.astro`
- **Props:** (read source file for details)
