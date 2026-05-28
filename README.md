# N7 Banking — Frontend Implementation

A pixel-perfect, fully responsive frontend implementation of the N7 fintech landing page, built with **Next.js 16** and **Tailwind CSS v4**.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Fonts**: Archivo, Chivo Mono, Roboto, Plus Jakarta Sans (via Google Fonts)
- **Deployment**: Vercel

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Design tokens, custom animations, utilities
│   ├── layout.tsx           # Root layout with fonts & metadata
│   └── page.tsx             # Main page (section assembly)
├── components/
│   ├── ui/
│   │   ├── Button.tsx       # Primary/outline/ghost variants
│   │   └── Badge.tsx        # Pill badge component
│   ├── Navbar.tsx           # Sticky responsive navbar
│   └── MarqueeTicker.tsx    # Yellow infinite scrolling ticker
├── sections/
│   ├── HeroSection.tsx      # Hero with mockup + trusted-by logos
│   ├── SolutionsSection.tsx # 5 solution cards grid
│   ├── CoreBankingSection.tsx # Dashboard mockup split layout
│   ├── FeaturesSection.tsx  # Feature checklist + CB7 UI mockup
│   ├── DigitalBankingSection.tsx # Phone mockups + feature rows
│   ├── PaperlessCTASection.tsx   # Full-width CTA strip
│   ├── InsightsSection.tsx  # Blog cards grid
│   ├── CaseStudiesSection.tsx    # Case studies with pagination
│   └── FooterSection.tsx    # Footer with N7 logo + links
├── data/
│   ├── solutions.ts         # Solution cards data
│   ├── insights.ts          # Blog posts data
│   ├── caseStudies.ts       # Case study cards data
│   └── footerLinks.ts       # Footer links & addresses
└── public/
    └── assets/              # Add your Figma-exported images here
```

## 🛠️ Setup & Development

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd assign

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm run start
```

## 🌐 Vercel Deployment

This project is pre-configured for Vercel deployment:

1. Push your code to GitHub
2. Import the repository on [vercel.com](https://vercel.com)
3. Click **Deploy** — no additional configuration needed

Or use the Vercel CLI:
```bash
npx vercel
```

## 🎨 Design System

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `n7-black` | `#000D12` | Main background |
| `n7-dark` | `#030D1B` | Section backgrounds |
| `n7-navy` | `#081E69` | Accent dark blue |
| `n7-sky` | `#00B4FD` | Gradient start |
| `n7-blue` | `#003ACE` | Gradient end / CTA |
| `n7-white` | `#E9F4F9` | Primary text |
| `n7-muted` | `#586E84` | Secondary/muted text |
| `n7-purple` | `#9280FD` | Transaction accent |
| `n7-yellow` | `#FFD600` | Marquee ticker bg |

### Typography
- **Headings**: Archivo (500–700)
- **Buttons**: Chivo Mono (400, uppercase)
- **Body**: Archivo (400)
- **Card UI**: Plus Jakarta Sans (400–700, replaces Gilroy)

## 📸 Adding Real Assets

To add your Figma-exported images:

1. Export images from Figma (PNG/WebP)
2. Place them in `public/assets/`
3. Reference them with `<Image src="/assets/your-image.webp" ... />`

## 🔧 Customization

- **Data**: Edit files in `data/` to update content
- **Colors**: Modify `@theme` block in `app/globals.css`
- **Animations**: Adjust `@keyframes` in `globals.css`

## 📱 Responsive Breakpoints

| Breakpoint | Width | Target Device |
|-----------|-------|---------------|
| Default | < 640px | Mobile |
| `sm` | 640px | Large mobile |
| `md` | 768px | Tablet |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |

---

Built for the Codelinear technical assignment.
