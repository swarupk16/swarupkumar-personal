# swarupkumar-personal

Personal branding website for **Swarup Kumar** — Engineering Leader, Data Scientist, Digital Transformation Practitioner.

🌐 **Live:** [www.swarupkumar.com](https://www.swarupkumar.com)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router, Static Export) |
| Language | TypeScript |
| Styling | CSS Modules (vanilla, no Tailwind) |
| Deployment | AWS S3 + CloudFront |
| CI/CD | GitHub Actions |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build static export
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
swarupkumar-personal/
├── src/
│   └── app/
│       ├── layout.tsx        # Root layout, metadata, schema.org
│       ├── page.tsx          # Main homepage
│       └── globals.css       # Global styles & design tokens
├── public/
│   ├── headshot.jpg          # ← ADD YOUR PHOTO HERE
│   └── favicon.ico
├── .github/
│   └── workflows/
│       └── deploy.yml        # CI/CD: build → S3 → CloudFront
├── next.config.js            # Static export config
├── tsconfig.json
├── .env.example
└── README.md
```

---

## Adding Your Headshot

1. Add your photo as `public/headshot.jpg` (recommended: 800×900px, JPEG)
2. In `src/app/page.tsx`, find the `photo-placeholder` div and replace with:
```tsx
<img src="/headshot.jpg" alt="Swarup Kumar" />
```

---

## AWS Deployment

### Prerequisites

1. S3 bucket configured for static website hosting
2. CloudFront distribution pointing to the S3 bucket
3. Route 53 (or DNS provider) pointing `www.swarupkumar.com` to CloudFront

### GitHub Secrets Required

| Secret | Description |
|--------|-------------|
| `AWS_ACCESS_KEY_ID` | IAM user access key (deploy-only permissions) |
| `AWS_SECRET_ACCESS_KEY` | IAM user secret key |
| `S3_BUCKET_NAME` | Your S3 bucket name (e.g. `swarupkumar-personal`) |
| `CLOUDFRONT_DISTRIBUTION_ID` | CloudFront distribution ID |

### IAM Policy for Deploy User

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::YOUR_BUCKET_NAME",
        "arn:aws:s3:::YOUR_BUCKET_NAME/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": "cloudfront:CreateInvalidation",
      "Resource": "arn:aws:cloudfront::ACCOUNT_ID:distribution/DISTRIBUTION_ID"
    }
  ]
}
```

### Deployment Flow

```
git push main
    └─► GitHub Actions triggers
        ├─► npm ci + npm run lint
        ├─► npm run build (generates /out)
        ├─► aws s3 sync out/ → S3 bucket
        └─► CloudFront cache invalidation
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

---

## SDLC Guidelines

- **Branching:** `main` (production) · `develop` (staging) · `feature/*` (features)
- **PR Flow:** feature branch → PR to develop → review → merge → PR to main → deploy
- **Commit Style:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`)
- **Linting:** ESLint runs on every PR via CI
- **Secrets:** Never commit `.env.local` — all secrets via GitHub Secrets

---

## License

© Swarup Kumar. All rights reserved.
