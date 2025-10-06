# Ecommerce App (minimal scaffold)

This is a minimal Next.js 14 + TypeScript + Tailwind CSS scaffold with basic Navbar and Footer components.

Features
- TypeScript
- Tailwind CSS
- Minimal components: `Navbar`, `Footer`

Required manual steps
1. Install dependencies (run in PowerShell as admin or use a terminal with script execution allowed):

```powershell
cd D:\project\test1\ecommerce-app
npm install
```

If PowerShell blocks scripts (ExecutionPolicy), either run PowerShell as Administrator and set:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

or use Git Bash / Windows Terminal with a shell that allows npm.

2. Run the development server:

```powershell
npm run dev
```

Folder structure (key files)

- app/
  - layout.tsx         # Root layout that imports `globals.css` and includes Navbar & Footer
  - page.tsx           # Home page
  - globals.css        # Tailwind globals and base styles
- components/
  - Navbar.tsx         # Top navigation with Home, Products, Cart, Login links
  - Footer.tsx         # Footer with same links
- next.config.js       # Next.js config (no appDir experimental option)
- package.json         # npm scripts: dev, build, start

Notes about shadcn/ui
- shadcn/ui requires additional setup (Radix + shadcn components). This scaffold uses simple components styled with Tailwind.
If you want to integrate `shadcn/ui`, follow the official guide: https://ui.shadcn.com/docs/installation

Verification
- After running `npm install` and `npm run dev`, open http://localhost:3000 to see the app.
