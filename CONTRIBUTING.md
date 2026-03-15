# Contributing & SDLC Guide

This document outlines the development workflow, branching strategy, and deployment process.

---

## Branching Strategy

```
main           ← Production (auto-deploys to AWS on push)
  └── feature/your-feature-name   ← All new work
  └── fix/issue-description       ← Bug fixes
  └── content/section-update      ← Content-only changes
```

**Never commit directly to `main`.** Always raise a Pull Request.

---

## Commit Convention (Conventional Commits)

| Prefix | Use for |
|--------|---------|
| `feat:` | New section, page, or feature |
| `fix:` | Bug or layout fix |
| `content:` | Text, copy, or data updates |
| `style:` | CSS changes (no logic) |
| `chore:` | Dependencies, tooling, config |
| `docs:` | README or documentation updates |

**Examples:**
```
feat: add testimonials section
content: update hero tagline and stats
fix: mobile nav overflow on small screens
chore: upgrade next to 14.2.1
```

---

## Development Workflow

```bash
# 1. Create a branch
git checkout -b feature/add-testimonials

# 2. Make changes, then commit
git add .
git commit -m "feat: add testimonials section with 3 client quotes"

# 3. Push and open PR
git push origin feature/add-testimonials
# Open PR → main on GitHub

# 4. PR is reviewed, merged → GitHub Actions auto-deploys
```

---

## Local Development

```bash
npm install
npm run dev        # Start dev server at localhost:3000
npm run build      # Test production build locally
npm run lint       # Run ESLint — must pass before merge
```

---

## Deployment Pipeline

```
PR merged to main
    └─► GitHub Actions: deploy.yml
        ├── npm ci
        ├── npm run lint       (fails fast on errors)
        ├── npm run build      (generates /out)
        ├── aws s3 sync        (assets: long cache, HTML: no cache)
        └── cloudfront invalidation
```

**Secrets needed in GitHub → Settings → Secrets → Actions:**
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID`

---

## Content Updates (Quick Guide)

| What to change | Where |
|----------------|-------|
| Hero title / tagline | `src/app/page.tsx` → hero section |
| Career timeline | `src/app/page.tsx` → timeline array |
| Stats / numbers | `src/app/page.tsx` → trust-row / stats array |
| Services | `src/app/page.tsx` → services array |
| WhatsApp number | `src/app/page.tsx` → `WA_NUMBER` constant (consulting site) |
| CV link | `src/app/page.tsx` → `href` on CV button |
| Headshot | Replace `public/headshot.jpg` |
| Colors / fonts | `src/app/globals.css` → `:root` variables |
| SEO / meta | `src/app/layout.tsx` → `metadata` object |

---

## Adding a New Page

```bash
# Create the page file
touch src/app/blog/page.tsx

# Add navigation link in layout or nav component
# Commit as: feat: add blog page
```

---

## AWS Infrastructure Notes

- **Region:** `ap-south-1` (Mumbai) — closest to Bangalore
- **S3:** Static website hosting, all public read
- **CloudFront:** HTTPS, custom domain, cache invalidated on every deploy
- **IAM:** Least-privilege deploy user — S3 put/delete + CloudFront invalidation only
- **DNS:** Route 53 or external provider CNAME → CloudFront domain

---

## PR Checklist

Before merging a PR, confirm:
- [ ] `npm run lint` passes with zero errors
- [ ] `npm run build` completes successfully
- [ ] No `.env.local` or secrets committed
- [ ] Mobile responsiveness tested (browser DevTools)
- [ ] Headshot placeholder replaced if adding photo
