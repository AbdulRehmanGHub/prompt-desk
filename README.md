# Prompt Desk

Search your personal prompt pack, fill `YOUR INPUT` slots, and copy in one click.

## Run

```bash
cd prompt-desk
npm install
npm run sync-prompts
npm run dev
```

Open http://localhost:3000

Run the tests with `npm test` (needs Node 22.18 or newer).

## How to use

1. Type what you need in the search box (e.g. `error`, `PR`, `feature`)
2. Optionally click a category chip
3. Click **Fill & copy**, fill the slots, then **Copy filled**
   - Or **Copy prompt** for the blank template
4. Paste into Cursor, ChatGPT, or Claude

## Sync from prompt pack

After editing `../cursor-prompt-pack/prompts/`:

```bash
npm run sync-prompts
```

That copies markdown into [`content/prompts/`](./content/prompts/). Restart `npm run dev` if needed.

Pack repo: https://github.com/AbdulRehmanGHub/prompt-pack

## Deploy (Vercel)

```bash
npx vercel
```

Link the GitHub repo `AbdulRehmanGHub/prompt-desk` in the Vercel dashboard for auto-deploys on push.

## Stack

Next.js + TypeScript + Tailwind. No auth, no database, no API keys.
