# 🍎 Apple MacBook Pro Showcase

A stunning 3D interactive showcase of the MacBook Pro M4 built with Next.js, featuring smooth scroll animations and immersive 3D graphics.

## ✨ Features

- **3D MacBook Model**: High-quality 3D models with realistic rendering
- **Scroll Animations**: Smooth scroll-triggered animations using GSAP
- **Responsive Design**: Fully responsive layout built with Tailwind CSS
- **Performance Optimized**: Leverages React Three Fiber for efficient 3D rendering
- **Modern Stack**: Built with Next.js 15, React 19, and TypeScript

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Animations**: GSAP with ScrollTrigger
- **Styling**: Tailwind CSS
- **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd AppleSite
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Run the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx           # Main page with sections
│   └── globals.css        # Global styles
├── components/
│   ├── MacBook.tsx        # 3D MacBook component
│   ├── Scene.tsx          # Three.js scene setup
│   └── index.ts           # Component exports
└── lib/
    └── utils.ts           # Utility functions

public/
└── assets/
    ├── Macbook_Top.glb    # 3D model (top part)
    └── Macbook_Bottom.glb # 3D model (bottom part)
```

## 🎯 Key Components

- **MacBook.tsx**: Contains the 3D MacBook model with GSAP scroll animations
- **Scene.tsx**: Sets up the Three.js canvas and camera controls
- **page.tsx**: Main page with hero section and feature sections

## 🌐 Deploy to GitHub Pages

Follow these steps to deploy your project to GitHub Pages:

### Step 1: Configure Next.js for Static Export

1. Update `next.config.ts`:
```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: '/AppleSite', // Replace with your repository name
  assetPrefix: '/AppleSite/', // Replace with your repository name
}

module.exports = nextConfig
```

### Step 2: Update Asset Paths

Update the asset paths in `src/components/MacBook.tsx` to use the correct base path:
```typescript
const topModel = useGLTF("/AppleSite/assets/Macbook_Top.glb");
const bottomModel = useGLTF("/AppleSite/assets/Macbook_Bottom.glb");
```

### Step 3: Add Build Script

Add a build script for GitHub Pages in `package.json`:
```json
{
  "scripts": {
    "build:github": "next build && touch out/.nojekyll"
  }
}
```

### Step 4: GitHub Repository Setup

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to your repository on GitHub
3. Navigate to **Settings** → **Pages**
4. Under **Source**, select **GitHub Actions**

### Step 5: Create GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          
      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8
          
      - name: Install dependencies
        run: pnpm install
        
      - name: Build
        run: pnpm build
        
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Step 6: Deploy

1. Commit and push the workflow file:
```bash
git add .github/
git commit -m "Add GitHub Pages deployment workflow"
git push origin main
```

2. The workflow will automatically run and deploy your site
3. Your site will be available at: `https://[username].github.io/AppleSite/`

## 🔧 Development

### Adding New Animations

To add new scroll animations, modify the `useEffect` in `MacBook.tsx`:

```typescript
gsap.timeline({
  scrollTrigger: {
    trigger: "#your-section",
    start: "top bottom",
    end: "top top",
    scrub: true,
  },
})
.to(targetRef.current, {
  // Your animation properties
});
```

### Customizing Styles

The project uses Tailwind CSS. Modify styles in:
- `src/app/globals.css` for global styles
- Component files for component-specific styling
- `tailwind.config.ts` for Tailwind configuration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help with deployment, please open an issue or contact the maintainers.
