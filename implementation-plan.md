# Frontend Implementation Plan — The Teaching Hub (TTH)

**Project type:** First website / frontend-only build  
**Website / institute brand:** The Teaching Hub (TTH)  
**Owner and founder:** ER. Nitin Chauhan  
**Framework:** Next.js (App Router)  
**Prepared:** 30 December 2026  
**Initial reference supplied:** [Google share link](https://share.google/PDIREgf74GjKjskSM)

---

## 1. Project understanding

The project is to create the first official website for **The Teaching Hub (TTH)**, an academic coaching and learning centre offering coaching for **Classes 1 to 12 across academic subjects**.

**ER. Nitin Chauhan** is the owner and founder behind TTH. His mathematics expertise should be visible in the founder profile and contribute to the organisation's credibility, but the website must represent TTH as a **multi-subject academic coaching centre**, not as a mathematics-only institute.

There is no prior website, established digital design system, or approved website copy to reuse. The supplied Google share link is the only initial reference. It could not be resolved in the current research environment, so no business facts have been inferred from it. This plan is therefore based on the details explicitly provided by the owner/client and identifies the remaining information that must be gathered before launch.

### Confirmed project inputs

| Item | Confirmed understanding | Website treatment |
|---|---|---|
| Institute / website brand | **The Teaching Hub (TTH)** | Use as the primary brand in the logo/wordmark, header, page titles, and primary messaging. |
| Owner / founder | **ER. Nitin Chauhan** | Present as the owner and founder of TTH in the About section and founder profile. Keep the institute brand more prominent than the individual's name in global navigation and core branding. |
| Founder expertise | Mathematics expert | Highlight as part of the founder's professional profile; do not imply TTH teaches only Mathematics. |
| Academic coverage | Classes 1 to 12 | Create a clear class-level browsing experience spanning the full school range. |
| Subject coverage | All academic subjects | Organise the offering by class/grade and subject after the exact class-wise subject list is confirmed. |
| Website status | First website | Establish the brand identity, information architecture, content structure, and responsive experience from the ground up. |
| Reference material | One Google share link | Revisit if an accessible URL, screenshots, source text, or exported profile details become available. |

### Positioning guidance

TTH should be positioned as a structured, credible academic coaching destination for school students from Classes 1–12, with a clear experience for both students and parents. The website should communicate breadth of academic support without making unsupported claims about results, rankings, board affiliations, class sizes, teaching methods, or years of experience.

The phrase “one of the best coaching areas” is an intended positioning direction, not independently verified proof. Avoid publishing “No. 1”, “best”, “top-rated”, guaranteed-score, or similar comparative claims unless the owner provides substantiation.

---

## 2. Primary goals and audiences

### Website goals

1. Establish **The Teaching Hub (TTH)** as the primary brand and communicate its role as a Classes 1–12 academic coaching centre.
2. Help parents and students quickly locate the relevant class level and understand which academic subjects are available.
3. Present ER. Nitin Chauhan as the owner and founder, with his mathematics expertise clearly represented without narrowing the institute's overall offering.
4. Explain the centre's teaching approach and student support process using accurate, owner-approved information.
5. Provide a simple path to enquire about classes, schedules, admissions, or subject availability.
6. Build a responsive, accessible, fast frontend that can be extended later without rebuilding the design system.
7. Develop two genuinely different end-to-end UI/UX concepts for review before selecting one for full implementation.

### Primary audiences

- **Students (Classes 1–12):** Need to identify their class level, find relevant subject information, and understand how to enquire or get started. The interface should be age-aware without becoming childish.
- **Parents / guardians:** Need clarity about class coverage, subjects, curriculum or board alignment, teaching arrangements, educator credentials, location, schedule, and the enquiry process.
- **Prospective families:** Need a quick overview of TTH, its founder, academic offering, and practical contact information.
- **Returning visitors:** Need direct access to class/subject information, announcements (if maintained), and contact details.

The exact audience mix, preferred language, and location-based requirements should be confirmed with the owner.

---

## 3. Content discovery and owner inputs required

The frontend can be prototyped before every detail is available. However, final copy and launch content must be checked against owner-approved information.

### A. Brand and institute information

- Confirm the public-facing brand styling: **The Teaching Hub**, **The Teaching Hub (TTH)**, or **TTH — The Teaching Hub**.
- Confirm how the professional prefix should be styled: `ER. Nitin Chauhan` (for example, whether punctuation/capitalisation is exactly as shown).
- Confirm whether TTH has a tagline, logo, established colours, or any offline branding.
- Full centre address, locality, city, state, PIN code, and verified map pin.
- Primary phone number, WhatsApp number, and official email address.
- Official social profiles, if any.
- Preferred language experience: English, Hindi, or bilingual. If bilingual, confirm whether all pages need translated content or only key information.

### B. Class and subject information

This is the most important content requirement because TTH serves Classes 1–12 across academic subjects.

- Confirm the education boards / curricula supported (for example, CBSE, ICSE, or state board only if actually offered).
- Confirm the exact subjects offered for each class or class group.
- Confirm whether the centre supports all subjects for every class, or whether subject availability changes by class.
- Confirm whether Classes 11–12 have streams or subject combinations, and list the actual supported options.
- Confirm the class grouping preferred by the owner. A possible website grouping is:
  - Primary: Classes 1–5
  - Middle: Classes 6–8
  - Secondary: Classes 9–10
  - Senior Secondary: Classes 11–12
- Confirm whether school homework support, concept coaching, exam preparation, board-exam preparation, or other academic support is offered. Do not add these as services until confirmed.
- Confirm whether coaching is offline, online, or hybrid.
- Confirm batch structure, schedule, duration, batch size, admission windows, and fee information if these are intended to be public.

### C. Teaching and student support

- The actual teaching approach used at TTH.
- Whether classes include concept explanation, guided examples, practice work, doubt-clearing, revision, assessments, homework support, or parent updates.
- Whether students can join a trial/demo class or attend a counselling session.
- How parents receive updates, if such a process exists.
- Any class-specific or subject-specific learning resources that the centre genuinely provides.

### D. Founder and trust information

- Approved founder biography for ER. Nitin Chauhan.
- Verified qualifications, professional credentials, and teaching experience.
- A current, high-resolution founder portrait.
- Actual classroom / teaching photos, if available and approved.
- Genuine testimonials with permission to publish the student's / parent's name and photo.
- Verified academic results or achievements, including year, examination, context, and publication permission.

**Content integrity rule:** Do not invent student names, reviews, marks, ranks, pass percentages, years of experience, board affiliations, credentials, addresses, phone numbers, schedules, fee amounts, or class-wise subject availability. Use clearly marked prototype placeholders internally and remove or replace them before production.

---

## 4. Recommended information architecture

The site should make the Classes 1–12 offering easy to understand without becoming a cluttered school portal. The recommended structure is:

| Page | Purpose | Core content |
|---|---|---|
| Home | Establish TTH and guide visitors | Brand introduction, Classes 1–12 overview, subject coverage, founder introduction, teaching approach, verified proof, FAQs, enquiry CTA |
| Classes & Subjects | Help families find the correct academic offering | Class-group navigation, class-level details, subject list, board/curriculum information, and class-specific enquiry actions |
| About TTH | Explain the centre and its educational focus | TTH's purpose, approved background, values, facilities or teaching environment if confirmed, and how the centre supports students |
| Founder | Establish the person behind the institute | ER. Nitin Chauhan's approved biography, mathematics expertise, qualifications, experience, and teaching philosophy |
| Teaching Approach | Explain how learning is supported | Actual teaching process, practice / assessment / revision approach, and student or parent support—only where confirmed |
| Contact / Enquiry | Convert interest into a conversation | Verified phone, WhatsApp, email, address, map, and enquiry options |

### Class and subject browsing model

Use the four class groups below as a proposed information architecture, not as a claim about separate programmes or streams. The exact class-to-subject mapping must be supplied by TTH.

| Proposed group | Classes | Website experience |
|---|---:|---|
| Primary | 1–5 | Simple, parent-friendly overview; display only confirmed subjects and support details. |
| Middle | 6–8 | Clear class selector and subject list; provide practical details without overwhelming students. |
| Secondary | 9–10 | Strong visibility for confirmed subjects, curriculum alignment, and relevant examination support if offered. |
| Senior Secondary | 11–12 | Display only the actual subjects / streams / combinations taught by TTH. Do not imply all streams or subjects are available without confirmation. |

On the Classes & Subjects page, visitors should be able to select a class and see its available subjects. If there are only a few combinations, use clear sections rather than adding unnecessary filters. If there are many confirmed combinations, a simple class selector or tab system may be appropriate.

### Optional content modules

- **FAQs:** Include questions about classes, subjects, boards, schedules, fees, and admissions only when the owner can provide accurate answers.
- **Results / Student Stories:** Add only with evidence and publication consent. Do not create a results page merely to fill space.
- **Study Resources / Articles:** Defer until TTH has a real publishing plan and useful educational content.
- **Announcements:** Add only if class schedules, admission dates, or notices will be maintained regularly.

### Suggested global navigation

`Home` · `Classes & Subjects` · `About TTH` · `Founder` · `Contact`

Primary navigation action: **Enquire About Classes**. Connect it to the confirmed WhatsApp, phone, or enquiry route once contact details are supplied.

---

# 5. Two distinct UI/UX directions

The two concepts below must look and behave like two different website experiences. They are not the same template with different colours. Each direction should be explored across the core page templates—Home, Classes & Subjects, About TTH / Founder, Teaching Approach, and Contact—so the owner can compare complete design systems and user journeys.

## Direction A — The Teaching Hub: The Academic Institution

**Creative idea:** A confident, structured identity that makes TTH feel like a well-organised academic learning institution. The design language is editorial, precise, and information-led. It communicates breadth across Classes 1–12 through a strong academic structure rather than relying on generic coaching-centre graphics.

### Brand character

- Credible, organised, thoughtful, and academically focused.
- Institutional confidence without looking corporate or impersonal.
- Strong hierarchy that helps parents quickly understand class levels and academic coverage.
- The founder is a visible part of TTH's identity, but TTH remains the primary brand.

### Visual system

- **Palette:** Deep ink / midnight navy, warm paper / ivory, muted graphite, and one restrained accent such as cobalt or teal. Use colour with consistent meaning rather than assigning random colours to every class card.
- **Typography:** A distinctive editorial display face for selected headings, paired with a highly legible sans-serif for body copy, labels, navigation, and course information. Use a consistent, readable type scale.
- **Layout:** Asymmetric editorial grid, strong alignment, generous margins, deliberate whitespace, fine dividers, and structured content columns.
- **Graphic language:** A disciplined academic visual system using typographic class markers, subject labels, carefully drawn diagrams, subtle grids, and learning-related notation. Mathematics can appear as one visual accent connected to the founder, not as the entire brand identity.
- **Photography:** Founder portrait and real teaching-space imagery treated with an editorial crop and consistent art direction. Avoid generic stock-photo compositions.
- **Motion:** Minimal and purposeful. Restrained transitions, subtle line movement, and discreet navigation feedback only.

### Home page experience

1. **Hero — TTH first**
   - Lead with The Teaching Hub name and a concise statement that explains the Classes 1–12 academic coaching offering.
   - Supporting copy should explain the real academic coverage once class/subject details are confirmed.
   - Primary CTA: Explore Classes & Subjects.
   - Secondary CTA: Enquire About Classes.
   - Use a strong founder portrait or a carefully composed academic typographic layout. Do not fabricate a classroom scene.
2. **Academic coverage — Classes 1–12**
   - Present the four proposed learning stages (Primary, Middle, Secondary, Senior Secondary) as a coherent pathway.
   - Each stage links to the relevant class and subject information.
   - Do not display arbitrary number counters, unverified claims, or fabricated performance statistics.
3. **Subjects at TTH**
   - Display the confirmed subject categories in a clean editorial layout.
   - The content model should support different subjects for different classes; do not imply that every subject is taught at every level unless confirmed.
4. **About The Teaching Hub**
   - Explain the centre's academic purpose, approach, and environment using approved information.
5. **Meet the Founder — ER. Nitin Chauhan**
   - Dedicated profile module with portrait, verified credentials, experience, and mathematics expertise.
   - State clearly that he is the owner and founder of TTH.
6. **How learning works**
   - A structured, numbered explanation of the real teaching process. Only publish steps that the owner confirms.
7. **Trust and useful information**
   - Show verified testimonials, results, classroom photos, or practical FAQs. If verified proof is unavailable, prioritise useful parent information rather than inventing social proof.
8. **Final enquiry section**
   - Calm, high-contrast enquiry panel with clear phone / WhatsApp actions once verified.

### Supporting page treatments

- **Classes & Subjects:** A structured academic catalogue with class-group navigation and a clear class-to-subject relationship. Each class detail should show only confirmed subjects, curriculum, format, and enquiry options.
- **About TTH:** A considered institutional overview with the centre's purpose, values, learning environment, and approved background.
- **Founder:** A profile-led editorial page with a strong portrait, concise biography, verified qualifications, experience, and mathematics expertise.
- **Teaching Approach:** A structured long-form page using numbered steps, examples, or diagrams based on the actual teaching process.
- **Contact:** Minimal and direct, with verified contact details, directions, and a simple enquiry path.

### Strengths and risks

**Strengths:** A distinctive and credible institutional presence; easy for parents to scan; strong information architecture for a broad Classes 1–12 offering; scalable as TTH adds or revises subjects.

**Risks to control:** It could feel too formal or dense. Keep the writing approachable, use real photography, and make class discovery obvious. Avoid making mathematics the dominant visual motif across every page.

---

## Direction B — The Teaching Hub: The Student & Parent Journey

**Creative idea:** A warmer, more human, action-oriented experience that helps a family answer three questions quickly: “Which class level is right?”, “Which subjects are available?”, and “How do we enquire?” The design feels like entering a focused, welcoming learning space—not a childish school app or a generic ed-tech dashboard.

### Brand character

- Warm, approachable, practical, and encouraging.
- Student-friendly while remaining reassuring and professional for parents.
- Clear pathways and plain-language explanations.
- Founder presence integrated into the experience as the person behind TTH.

### Visual system

- **Palette:** Warm off-white, soft charcoal, and one distinctive, controlled accent such as deep green, terracotta, or a strong blue. Additional tints may support class grouping, but the palette must remain restrained and accessible.
- **Typography:** Contemporary humanist sans-serif with strong readability. Use a distinctive display treatment for key headings without sacrificing clarity.
- **Layout:** More modular and journey-led than Direction A. Use purposeful content panels, clear class selectors, well-spaced subject lists, and clear action areas. Avoid turning every piece of content into a rounded card.
- **Graphic language:** Simple class-level markers, helpful subject labels, learning-path diagrams, and occasional hand-drawn academic details. Avoid floating blobs, generic gradient shapes, and decorative icons without meaning.
- **Photography:** Genuine founder and classroom photography. If unavailable, use custom typographic or diagram-based visuals rather than generic student stock imagery.
- **Motion:** Lightweight state changes for class selection, accessible accordions, and modest interaction feedback. Avoid scroll-jacking, excessive entrance animations, or sticky elements that obstruct reading.

### Home page experience

1. **Hero — make the next step clear**
   - Introduce The Teaching Hub as an academic coaching destination for Classes 1–12.
   - Explain that students and parents can explore class-wise subject availability.
   - Primary CTA: Find Your Class.
   - Secondary CTA: Talk to TTH.
   - Use a welcoming, genuine founder portrait or a custom learning-themed visual.
2. **Find your class**
   - A prominent class selector or four class-group pathways.
   - Selecting a class reveals the corresponding confirmed subject list or takes the visitor to that class section.
   - Do not show a subject as available at a class level until the owner confirms it.
3. **Explore subjects**
   - A clear subject index with meaningful grouping and links back to relevant classes.
   - If the subject list is extensive, provide a simple filter by class; otherwise keep it as a scannable list.
4. **Meet the founder**
   - Introduce ER. Nitin Chauhan as the owner and founder of TTH, with a concise profile and mathematics expertise.
   - Keep the story personal, factual, and free of exaggerated credentials.
5. **What to expect from learning at TTH**
   - A short, visual explanation of the confirmed teaching and support process.
6. **Parent information / FAQs**
   - Answer practical questions about class coverage, subjects, boards, schedules, and admissions as soon as the owner confirms the answers.
7. **Real experiences, if available**
   - Display genuine, permissioned student / parent feedback or verified outcomes. If not available, omit the section rather than using placeholder testimonials.
8. **Easy enquiry panel**
   - Clear call, WhatsApp, or enquiry actions with the verified contact details.

### Supporting page treatments

- **Classes & Subjects:** Guided browsing experience. Start with class-group selection, then show class-level subjects and a practical enquiry action. Keep the selection interface easy to use on mobile.
- **About TTH:** More human storytelling with the centre's purpose, environment, and learning values.
- **Founder:** A welcoming, portrait-led profile that explains ER. Nitin Chauhan's role as founder and his mathematics expertise.
- **Teaching Approach:** A visual “what happens in a learning journey” explanation based on confirmed practices.
- **Contact:** Mobile-first contact page with tap-to-call, WhatsApp, directions, and a compact enquiry form only if a real submission destination is configured.

### Strengths and risks

**Strengths:** Makes the wide Classes 1–12 offering easier to browse; supports quick parent decisions; gives students a clear next step; naturally prioritises mobile enquiries.

**Risks to control:** It can become a generic coaching or ed-tech template if it relies on excessive cards, bright gradients, stock students, badges, or oversized icons. Keep the component count controlled and use a strong, consistent typographic system.

---

## 6. Comparison and decision criteria

| Decision area | Direction A — Academic Institution | Direction B — Student & Parent Journey |
|---|---|---|
| Overall feel | Editorial, structured, institution-led | Warm, practical, people-led |
| Main storytelling device | TTH's academic structure and class coverage | The visitor's path from class selection to enquiry |
| Layout | Asymmetric editorial grid | Modular, journey-led layouts |
| Colour behaviour | High-contrast neutrals with a restrained accent | Warm neutrals with a more visible controlled accent |
| Founder presentation | Editorial founder profile within the institution story | More personal introduction integrated into the visitor journey |
| Classes & subjects UX | Structured catalogue and class-group navigation | Guided selector and progressive class-to-subject discovery |
| Primary UX emphasis | Trust, organisation, and academic coverage | Find the right class and enquire quickly |
| Main design risk | Can feel too formal | Can feel like a generic coaching template |

### Evaluation scorecard

Review both concepts against the same criteria:

1. Is The Teaching Hub clearly recognised as the primary brand?
2. Is ER. Nitin Chauhan correctly presented as owner and founder, rather than as the name of the institute?
3. Can a parent identify the relevant class and available subjects without confusion?
4. Does the site clearly represent the full Classes 1–12 academic offering rather than appearing maths-only?
5. Is the founder represented authentically and credibly?
6. Is the enquiry action visible and easy to use on a phone?
7. Does the design feel deliberately created for TTH rather than adapted from a generic coaching template?
8. Can new or revised class/subject information be added without redesigning the website?
9. Does the interface remain readable, accessible, and fast?

**Prototype requirement:** Build both directions as separate concepts across the key page templates, not merely as two hero sections. Use the same verified content and assets in both so the owner can compare visual direction and usability fairly. Do not merge the directions before the owner selects one.

---

## 7. Frontend technology stack

| Layer | Recommendation | Purpose |
|---|---|---|
| Framework | Next.js App Router | Routing, layouts, metadata, and production-ready frontend structure |
| Language | TypeScript | Safer component interfaces and maintainable content models |
| Styling | Tailwind CSS with project design tokens | Responsive implementation while preserving a custom visual identity |
| Design tokens | CSS custom properties | Central control of colours, typography, spacing, borders, and surfaces for the selected direction |
| UI components | Custom React components | Avoid the visual constraints and familiarity of a prebuilt coaching-site template |
| Icons | Lucide React, used selectively | Consistent interface icons; avoid icon-heavy decoration |
| Animation | CSS transitions; Motion only where justified | Small, intentional interactions without unnecessary visual effects |
| Images | `next/image` | Responsive image sizing and optimisation |
| Forms | Client-side validation with a clearly defined submission destination | Frontend enquiry experience; connect to an approved service or backend later |
| Content | Typed local data modules / MDX for long-form content | Keep content separate from presentation in the first release |
| Deployment | Vercel or the owner's approved hosting provider | Preview deployments and production hosting |
| Quality | ESLint, TypeScript checks, Lighthouse, browser/device QA | Consistent code quality and release checks |

### Stack principles

- Use the current stable Next.js release at the time development begins; do not hard-code an outdated version into the plan.
- Prefer Server Components by default. Add Client Components only for real interactions such as mobile navigation, class selectors, accessible accordions, and validated enquiry forms.
- Do not introduce a CMS, database, authentication, Redux, or a complex state-management library unless a confirmed requirement calls for it.
- Keep the project frontend-only for this scope. A form that visually submits but has no actual delivery destination must not be presented as working. Until a destination is configured, use real phone / WhatsApp / email links or label the form as a prototype.
- Keep the visual identity custom. Tailwind is the styling utility, not the design system itself.

---

## 8. Suggested project structure

The structure supports the selected design direction and the Classes 1–12 class/subject catalogue. If both concepts are being reviewed in one codebase, keep their routes or branches clearly separated so their design systems do not accidentally mix.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                         # Selected home page
│   ├── classes-subjects/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx                     # About The Teaching Hub
│   ├── founder/
│   │   └── page.tsx                     # ER. Nitin Chauhan
│   ├── teaching-approach/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── concept-a/                       # Optional review route for Direction A
│   │   └── page.tsx
│   ├── concept-b/                       # Optional review route for Direction B
│   │   └── page.tsx
│   ├── globals.css
│   ├── not-found.tsx
│   └── sitemap.ts
├── components/
│   ├── layout/
│   │   ├── site-header.tsx
│   │   ├── site-footer.tsx
│   │   ├── mobile-navigation.tsx
│   │   └── page-container.tsx
│   ├── home/
│   │   ├── hero.tsx
│   │   ├── class-groups-overview.tsx
│   │   ├── subject-overview.tsx
│   │   ├── tth-introduction.tsx
│   │   ├── founder-introduction.tsx
│   │   ├── teaching-approach-preview.tsx
│   │   └── enquiry-cta.tsx
│   ├── academics/
│   │   ├── class-group-navigation.tsx
│   │   ├── class-selector.tsx
│   │   ├── class-subject-list.tsx
│   │   └── subject-item.tsx
│   ├── founder/
│   │   └── founder-profile.tsx
│   ├── contact/
│   │   ├── contact-options.tsx
│   │   └── enquiry-form.tsx
│   └── ui/
│       ├── button.tsx
│       ├── section-heading.tsx
│       ├── accordion.tsx
│       └── responsive-image.tsx
├── content/
│   ├── site.ts
│   ├── founder.ts
│   ├── class-groups.ts
│   ├── classes.ts
│   ├── subjects.ts
│   ├── teaching-approach.ts
│   └── faqs.ts
├── lib/
│   ├── metadata.ts
│   ├── validations.ts
│   └── utils.ts
└── types/
    └── content.ts
public/
├── images/
│   ├── founder/
│   ├── classroom/
│   └── learning/
└── icons/
```

This is a starting point, not a requirement to create every file immediately. Add a route or component only when it serves approved content or a real interaction. The two concept routes are optional review routes; separate Git branches are also suitable if that makes side-by-side review easier.

---

## 9. Content architecture and data separation

Keep institute facts, founder information, class/subject availability, and copy outside the JSX. This is essential because TTH is starting without legacy website content and class-wise details may be refined during discovery.

### Suggested TypeScript model

```ts
// src/types/content.ts
export type ClassGroup = {
  id: string;
  title: string;
  classRange: string;
  description: string;
  classNumbers: number[];
  published: boolean;
};

export type AcademicClass = {
  id: string;
  classNumber: number;
  label: string;
  board?: string[];
  subjectIds: string[];
  published: boolean;
};

export type Subject = {
  id: string;
  name: string;
  description?: string;
  published: boolean;
};

export type FounderProfile = {
  name: "ER. Nitin Chauhan";
  role: "Owner & Founder";
  expertise: string[];
  biography: string;
  qualifications?: string[];
  experience?: string;
  portrait?: string;
};

export type ContactDetails = {
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  mapUrl?: string;
};
```

### Suggested brand and site content

```ts
// src/content/site.ts
export const siteContent = {
  brandName: "The Teaching Hub",
  shortName: "TTH",
  ownerName: "ER. Nitin Chauhan",
  ownerRole: "Owner & Founder",
  classCoverage: "Classes 1–12",
  instituteDescription: "", // Add owner-approved positioning copy.
  contact: {
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    mapUrl: "",
  },
};
```

### Example class data structure

```ts
// src/content/classes.ts
export const academicClasses = [
  {
    id: "class-1",
    classNumber: 1,
    label: "Class 1",
    board: [], // Populate only after confirmation.
    subjectIds: [], // Add only subjects confirmed for this class.
    published: false,
  },
  // Continue through Class 12 after the owner confirms availability.
];
```

Use a `published` flag or equivalent so draft classes, subjects, and content cannot accidentally appear in production. Do not pre-populate every subject for every class based on assumptions. Empty contact values must not render broken buttons or placeholder links. Class 11–12 streams and combinations must be modelled only after the actual offering is known.

---

## 10. Design system and component standards

Create the design system only after the owner selects Direction A or Direction B. Do not blend the two design systems prematurely.

### Tokens to define

- Brand, text, muted text, surface, border, accent, and focus colours.
- Display, heading, body, and small-label typography.
- A responsive type scale using `clamp()` where useful.
- Content widths and spacing scale.
- Border radius and shadow rules.
- Button heights, focus states, and interaction states.
- Class-group and subject-label colour rules, if class colours are used.
- Breakpoints and grid behaviour.

### Component rules

- Build reusable components around repeated patterns, not around every individual `div`.
- Use a consistent button hierarchy: primary, secondary, and text link.
- Keep card styling purposeful; not every section needs a card.
- Use class selectors, tabs, or filters only when they make the class/subject catalogue easier to use.
- Use accordions only for content that benefits from progressive disclosure, such as FAQs.
- Ensure navigation and class selectors work with keyboard input and on small touch screens.
- Use semantic HTML landmarks and a logical heading order.
- Avoid decorative icons beside every heading, excessive rounded cards, glassmorphism, random gradients, floating blobs, generic illustrations, and animation added only to make a page appear modern.
- Avoid generic AI-generated page patterns: repetitive card grids, oversized gradient hero panels, meaningless metric counters, decorative pseudo-dashboards, and stock-photo collages.
- Use a consistent visual logic across pages. Every component should support a real information or interaction need.

---

## 11. Responsive experience

Design mobile layouts deliberately rather than shrinking the desktop design. Parents may visit from a phone and should be able to find a class, check subject availability, and enquire without friction.

### Mobile

- Single-column content flow with clear section separation.
- Compact header and accessible menu button.
- Easy-to-use class selection controls and scannable subject lists.
- Large tap targets and readable body text.
- Click-to-call and WhatsApp actions when verified.
- No horizontal overflow from class tables, subject labels, long headings, or diagrams.
- Optional sticky enquiry action only if it does not obstruct content or browser controls.

### Tablet

- Two-column layouts where content remains readable.
- Navigation adapts without squeezing labels.
- Class groups and subject lists reflow consistently.

### Desktop

- Controlled maximum content width and generous gutters.
- Use asymmetric or multi-column layouts only where they improve storytelling or navigation.
- Maintain consistent rhythm across pages.

Test at minimum at approximately 360px, 390px, 768px, 1024px, and 1440px viewport widths, in addition to real-device spot checks.

---

## 12. SEO, accessibility, and performance

### SEO foundation

- Use **The Teaching Hub** as the primary brand name in page titles and core metadata. Include **TTH** naturally where useful.
- Give every page a unique title and meta description based on confirmed information.
- Use one clear H1 per page and a logical heading structure.
- Add canonical URLs, Open Graph metadata, sitemap, and robots configuration when the domain is known.
- Use descriptive image alt text; decorative visuals should have empty alt text.
- Add LocalBusiness / EducationalOrganization structured data only when the public business name, address, phone, URL, and other required facts are verified. Do not create fictitious structured data.
- Build class and subject page titles from the confirmed offering (for example, a class-specific page only when that class and subject information is approved).
- Avoid keyword stuffing and unsupported local-superiority claims.

### Accessibility

- Meet WCAG 2.2 AA as the target standard.
- Ensure keyboard access, visible focus indicators, sufficient contrast, and labelled form controls.
- Respect reduced-motion preferences.
- Do not encode class, subject, or status meaning through colour alone.
- Make errors actionable and associated with their form fields.
- Ensure text remains readable when zoomed.
- Give tabs, selectors, and accordions correct accessible labels and state attributes.

### Performance

- Optimise and size images correctly; prefer genuine, compressed images over large unoptimised assets.
- Avoid autoplay video and unnecessary third-party scripts.
- Load custom fonts efficiently and limit the number of font families and weights.
- Use CSS for simple motion and avoid large animation dependencies unless required.
- Monitor Core Web Vitals and aim for strong Lighthouse results without treating a single lab score as proof of real-user performance.

---

## 13. Functional requirements for the frontend prototype

| Feature | Frontend behaviour | Dependency / launch condition |
|---|---|---|
| Main navigation | Route navigation, active state, accessible mobile menu | None |
| Class-group browsing | Links to Primary, Middle, Secondary, and Senior Secondary sections if this grouping is approved | Owner confirms the class grouping and availability |
| Class selector | Select a class and view its published subject list | Class-to-subject mapping confirmed |
| Subject browsing | Display subjects and show the classes for which each is available | Subject availability confirmed |
| Founder profile | Profile, portrait, credentials, expertise, and founder role | Approved biography, credentials, and assets |
| Teaching approach | Explain the centre's genuine teaching and student-support process | Owner-approved process details |
| FAQs | Accessible accordion | Owner-approved questions and answers |
| Phone CTA | `tel:` link | Confirmed phone number |
| WhatsApp CTA | WhatsApp deep link with prefilled neutral enquiry text | Confirmed WhatsApp number |
| Email CTA | `mailto:` link | Confirmed email address |
| Map / directions | External map link or embedded map | Verified full address and map pin |
| Enquiry form | Client-side validation and success / error UI | A real form submission endpoint or approved form provider before it is called functional |
| SEO metadata | Page titles, descriptions, social metadata | Confirmed business details and domain |

Do not store sensitive student information in the frontend. If TTH later requests student registration, fee payment, attendance, assessments, or a student/parent portal, treat that as a separate backend, privacy, and security scope.

---

## 14. Asset direction

### Priority assets to request

1. A high-resolution, current portrait of **ER. Nitin Chauhan**.
2. A genuine TTH logo or wordmark, if one exists. If not, create a typographic identity after the selected design direction is approved.
3. Real photos of the TTH teaching space / classroom, if suitable and approved.
4. Authentic teaching materials, notebooks, board work, or subject resources, with student-identifying information removed.
5. A confirmed class-wise subject list and any approved curriculum / programme information.
6. Verified founder biography, qualifications, and teaching experience.
7. Genuine student / parent testimonials or results only if documented and approved for publication.

### Image and illustration policy

- Do not use AI-generated portraits to represent the owner or real students.
- Do not use generic stock students as if they attend TTH.
- If genuine photography is unavailable, use typography, carefully drawn diagrams, and restrained academic graphics.
- Avoid using only mathematics equations as the site's visual identity; TTH represents multiple academic subjects.
- Use real educational examples and validate every equation, diagram, or subject visual before publishing.
- Obtain consent before publishing identifiable student images, names, feedback, or results.

---

## 15. Implementation workflow

### Step 1 — Verify the source and gather facts

- Obtain an accessible version of the supplied Google reference: direct public URL, screenshots, exported details, or source text.
- Confirm The Teaching Hub / TTH as the official brand treatment.
- Confirm the exact styling of ER. Nitin Chauhan's name and founder title.
- Collect the full class 1–12 subject matrix, supported boards/curricula, class groupings, teaching details, location, and contact information.
- Separate verified facts from draft positioning statements.

**Output:** Approved content inventory, class/subject matrix, asset checklist, and open-questions list.

### Step 2 — Establish two visual foundations

- Create separate moodboards, typography systems, colour systems, layout rules, and interaction styles for Direction A and Direction B.
- Produce desktop and mobile concepts for both directions.
- Design the key templates for both directions: Home, Classes & Subjects, About TTH / Founder, Teaching Approach, and Contact.
- Use the same confirmed content and assets in both concepts to make the comparison fair.

**Output:** Two complete, clearly differentiated UI/UX concepts.

### Step 3 — Review and select one direction

- Review both concepts against the scorecard in Section 6.
- Select one direction for full implementation.
- Finalise the navigation, class/subject discovery model, page hierarchy, content density, and interaction states.
- Do not combine elements from both directions without a deliberate design decision.

**Output:** Approved design direction and page-level design system.

### Step 4 — Build the Next.js foundation

- Configure Next.js App Router, TypeScript, Tailwind CSS, linting, and global design tokens.
- Implement the root layout, metadata foundation, header, footer, buttons, and responsive containers.
- Add typed content modules for TTH, the founder, class groups, classes, and subjects.
- Add safe handling for unpublished or missing content.

**Output:** Working application foundation and reusable component base.

### Step 5 — Implement the pages and academic browsing

- Build Home, Classes & Subjects, About TTH, Founder, Teaching Approach, and Contact.
- Implement the confirmed class-to-subject browsing experience.
- Add accessible navigation, class selectors (if required), accordions, and the agreed enquiry route.
- Use only approved text and real assets; keep pending content out of production views.

**Output:** Complete responsive frontend for the confirmed Classes 1–12 offering.

### Step 6 — Content and visual QA

- Verify every public claim against owner-approved source information.
- Check TTH naming, founder name and title, class coverage, each class-to-subject mapping, curricula, phone numbers, map pin, and CTA destinations.
- Check typography, spacing, line lengths, image crops, class selector behaviour, and page consistency.

**Output:** Content-accurate release candidate.

### Step 7 — Accessibility, performance, and cross-device QA

- Test keyboard navigation, focus states, contrast, form labels, tabs/selectors, and reduced motion.
- Test key viewport widths and current major browsers.
- Run Lighthouse and inspect performance / accessibility issues.
- Confirm all links, navigation routes, class/subject views, and metadata.

**Output:** QA checklist and launch-ready frontend.

### Step 8 — Deployment and handover

- Connect the approved domain and hosting provider.
- Configure production environment variables only if a real integration requires them.
- Validate the production build and live URLs.
- Provide source code, setup notes, content-editing instructions, and deployment details.

**Output:** Deployed website and handover documentation.

---

## 16. Acceptance checklist

### Brand and content

- [ ] **The Teaching Hub (TTH)** is the primary website / institute brand.
- [ ] **ER. Nitin Chauhan** is correctly identified as owner and founder.
- [ ] The founder's mathematics expertise is represented as founder expertise, not as the institute's only subject offering.
- [ ] Classes 1–12 are represented in the information architecture.
- [ ] Every published class-to-subject mapping is verified by the owner.
- [ ] Supported boards / curricula and Classes 11–12 combinations are accurately stated, if applicable.
- [ ] Address, phone, WhatsApp, email, and map link are verified.
- [ ] Every credential, result, testimonial, and comparative claim is substantiated and approved.
- [ ] No placeholder copy, fabricated metrics, fake testimonials, or dead contact links remain.

### UI/UX

- [ ] Two complete and distinctly art-directed concepts have been presented before implementation selection.
- [ ] Both concepts cover the key page templates, not only the home-page hero.
- [ ] The selected concept has a consistent design system across all pages.
- [ ] The website clearly communicates TTH's multi-subject academic coverage for Classes 1–12.
- [ ] Visitors can identify the class and available subjects without confusion.
- [ ] The founder is presented clearly without overpowering the TTH brand.
- [ ] Desktop, tablet, and mobile layouts are intentionally designed.
- [ ] Typography, spacing, colour, and image treatment are consistent.
- [ ] The visual language feels specific to TTH and avoids generic AI/template patterns.
- [ ] The main enquiry action is clear without being intrusive.

### Technical

- [ ] Next.js App Router and TypeScript are configured.
- [ ] Reusable components and content data are separated.
- [ ] Class and subject data are driven by typed content modules rather than hard-coded page markup.
- [ ] Unpublished / unverified content does not appear in production.
- [ ] No unnecessary global state or backend dependency has been introduced.
- [ ] All routes, class selectors, and navigation links work.
- [ ] Contact actions use verified destinations.
- [ ] Forms are connected to a real endpoint or are clearly marked as non-submitting prototypes.
- [ ] Metadata, sitemap, and image optimisation are configured.
- [ ] Keyboard, focus, contrast, reduced-motion, and responsive checks pass.
- [ ] Production build completes without errors.

---

## 17. Explicit out-of-scope items for this frontend phase

Unless separately approved, do not include:

- Admin dashboard or CMS integration.
- Student / parent login, authentication, or dashboards.
- Online fee collection or payment gateway.
- Attendance, assignment tracking, test results, or student records.
- Learning management system or online-class delivery platform.
- Backend database or custom API.
- Automated WhatsApp messaging or CRM integration.
- Fabricated reviews, ranking claims, or guaranteed academic outcomes.

These can be assessed as future requirements after the first website and its content are approved. The first release is an institutional marketing and information website, not a full student-management or learning-management platform.

---

### Updated Redesign Architecture (30 December 2026)

Instead of separate `/concept-a` and `/concept-b` preview pages or concept-selection cards on the homepage, both complete visual directions are live across the entire production route structure via a persistent top-bar switcher in the header:

- **Editorial** (`editorial`): Refined institutional art direction with serif + sans typography (`Newsreader` + `Plus Jakarta Sans`), archival ivory/navy palette, hairline rules, and full-width editorial compositions.
- **Contemporary** (`contemporary`): Energetic, student-centric modern experience with expressive display typography (`Bricolage Grotesque` + `DM Sans`), warm alabaster/deep forest/charcoal contrast bands, and intuitive class and subject discovery.

State is managed by `src/context/DesignContext.tsx`, persisted in `localStorage`, and switches immediately without page reload across all routes:

- `/` (Homepage: Hero, Introduction, Academic Programmes, Subjects, Why TTH, Founder, Learning Experience, Enquiry, Final CTA, Footer)
- `/about` (About The Teaching Hub)
- `/founder` (Founder: ER. Nitin Chauhan)
- `/programmes` (Academic Programmes for Classes 1 to 12)
- `/programmes/[classSlug]` (Individual Class Detail pages for Class 1 through Class 12)
- `/subjects` (Subjects organized by class applicability)
- `/contact` (Contact and Enquiry)

---

## 18. Immediate next action

The main content dependency is the **class-wise academic offering**. Before finalising the Classes & Subjects page, obtain a verified list of:

1. Classes offered (the current brief confirms Classes 1–12).
2. Subjects available for each class.
3. Boards / curricula supported, if applicable.
4. Class 11–12 subject groups or combinations, if applicable.
5. Coaching format, location, schedule, and enquiry contact details.

The original Google share link also needs to be supplied in an accessible form (direct public URL, screenshots, exported details, or copied source text) before any claims can be attributed to that source.

Until these details are available, proceed with the two visual concepts using only the confirmed brief: **The Teaching Hub (TTH)**, **owner and founder ER. Nitin Chauhan**, **mathematics expertise in the founder profile**, and **coaching for Classes 1–12 across academic subjects**. Keep all unverified business facts configurable and unpublished.
