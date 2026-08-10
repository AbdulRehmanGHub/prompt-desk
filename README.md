# Prompt Desk

Search your personal prompt pack and copy any prompt in one click.

## Run

```bash
cd prompt-desk
npm install
npm run dev
```

Open http://localhost:3000

## How to use

1. Type what you need in the search box (e.g. `error`, `PR`, `feature`)
2. Optionally click a category chip
3. Click **Copy prompt**
4. Paste into Cursor, ChatGPT, or Claude
5. Fill the `YOUR INPUT` section in the pasted text

## Where prompts live

Markdown files are in [`content/prompts/`](./content/prompts/).  
They were copied from `../cursor-prompt-pack/prompts/`.

To refresh after editing the pack:

```powershell
Remove-Item -Recurse -Force content\prompts
Copy-Item -Recurse -Force ..\cursor-prompt-pack\prompts content\prompts
```

Then restart `npm run dev` if needed.

## Stack

Next.js + TypeScript + Tailwind. No auth, no database, no API keys.
