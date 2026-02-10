# Where to change the texts

Use this as a map to edit all user-facing copy on the Aki landing page. Each item lists the **file**, the **kind of content**, and what to change.

---

## Page title & meta (browser tab, SEO)

| What | File | What to edit |
|------|------|--------------|
| Browser tab title | `app/layout.tsx` | `metadata.title` (e.g. `"Aki - Your AI Companion"`) |
| Meta description (SEO/social) | `app/layout.tsx` | `metadata.description` |

---

## Hero section (top of page)

| What | File | What to edit |
|------|------|--------------|
| Main headline (typing animation) | `components/TypingTitle.tsx` | Constant `FULL_TEXT` (e.g. `"Your quiet companion in a noisy universe"`). Line break is after `"Your quiet companion "`. |
| Subhead / tagline under headline | `components/HeroSection.tsx` | The paragraph under the title (e.g. *"Aki is a place to land when you need someone to talk to..."*) |
| Primary button | `components/HeroSection.tsx` | Button text (e.g. `"Join Waitlist"`) |
| Secondary button | `components/HeroSection.tsx` | Button text (e.g. `"Learn More"`) |
| Hero image alt text | `components/HeroSection.tsx` | `Image` component `alt` prop (spaceship/warp image) |

---

## Navigation (top bar)

| What | File | What to edit |
|------|------|--------------|
| Logo / site name | `components/Navigation.tsx` | The text `"Aki"` in the header |
| Nav links | `components/Navigation.tsx` | Link labels: `"Features"`, `"Story"` |
| Header CTA button | `components/Navigation.tsx` | Button text (e.g. `"Join Waitlist"`) |

---

## Features section

| What | File | What to edit |
|------|------|--------------|
| Section heading | `components/FeaturesSection.tsx` | `"What makes Aki different"` |
| Section subtext | `components/FeaturesSection.tsx` | The paragraph under the heading (e.g. *"Built for humans who want technology that feels like a companion..."*) |
| Each feature title & description | `components/FeaturesSection.tsx` | The `features` array: each object has `title` and `description` (e.g. `"Always Listening"`, `"Context-Aware Memory"`, `"Gentle Nudges"` and their descriptions) |

---

## Story section

| What | File | What to edit |
|------|------|--------------|
| Section heading | `components/StorySection.tsx` | `"The story behind Aki"` |
| Story paragraphs | `components/StorySection.tsx` | The three `<p>` blocks (origin of Aki, Alby, and the closing line *"Built for people who want technology that feels like art, not analytics."*) |
| Story image alt text | `components/StorySection.tsx` | `Image` `alt` prop (Alby artwork) |

---

## CTA / waitlist section

| What | File | What to edit |
|------|------|--------------|
| Section heading | `components/CTASection.tsx` | `"Ready to meet Aki?"` |
| Section subtext | `components/CTASection.tsx` | The paragraph about private beta and waitlist |
| Email input placeholder | `components/CTASection.tsx` | `placeholder="your@email.com"` (or your preferred placeholder) |
| Submit button | `components/CTASection.tsx` | Button text (e.g. `"Join Waitlist"`) |
| Disclaimer under form | `components/CTASection.tsx` | The small text (e.g. *"No spam. Just updates on Aki's journey."*) |

---

## Footer

| What | File | What to edit |
|------|------|--------------|
| Logo / brand name | `components/Footer.tsx` | The text `"Aki"` |
| Footer links | `components/Footer.tsx` | Link labels: `"Features"`, `"Story"`, `"Privacy"`, `"Terms"` (and their `href` if you add real pages) |
| Copyright line | `components/Footer.tsx` | The line with year and text (e.g. `"© 2026 Aki. Built with care."`) |

---

## Quick reference by file

- **`app/layout.tsx`** — Page title and meta description  
- **`components/TypingTitle.tsx`** — Hero headline (typing text)  
- **`components/HeroSection.tsx`** — Hero tagline, hero buttons, hero image alt  
- **`components/Navigation.tsx`** — Site name, nav links, header CTA  
- **`components/FeaturesSection.tsx`** — Features heading, subtext, and the `features` array (titles + descriptions)  
- **`components/StorySection.tsx`** — Story heading and all story paragraphs, story image alt  
- **`components/CTASection.tsx`** — CTA heading, subtext, email placeholder, submit button, disclaimer  
- **`components/Footer.tsx`** — Footer brand name, links, copyright text  

After editing, save the file; the dev server will reload so you can check the change in the browser.
