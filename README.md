# Content Repurpose

One post. Five formats. Paste your newsletter and get a Twitter thread, LinkedIn post, podcast show notes, re-engagement email, and key takeaway – all in your voice.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/forkable-factory/content-repurpose&env=ANTHROPIC_API_KEY&envDescription=Your%20Anthropic%20API%20key&envLink=https://console.anthropic.com/)

## What It Does

Newsletter creators spend hours manually rewriting each issue for different platforms. This tool eliminates that. One paste, five formats, all voice-matched to your publication. The "describe your voice" field is the most important input – it's what makes the output sound like you, not like AI.

## Quick Start

1. Click "Deploy with Vercel" above
2. Add your `ANTHROPIC_API_KEY` when prompted
3. Done – your instance is live

## Run Locally

```bash
git clone https://github.com/forkable-factory/content-repurpose
cd content-repurpose
echo "ANTHROPIC_API_KEY=your-key-here" > .env.local
npx vercel dev
```

## Stack

- Vanilla HTML/CSS/JS (zero dependencies)
- Vercel serverless functions
- Claude API (Anthropic)

## Licence

MIT

---

Part of [Forkable Factory](https://github.com/forkable-factory) – physical products should be developed the way software is.

Built by [Roman Martins](https://romanmartins.com)
