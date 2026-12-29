# How to edit the Projects section

Everything about projects lives in **one file: `src/data/projects.ts`**.
The home page cards, the `/projects` page, each `/projects/<slug>` page and the sitemap all read from it,
so you never need to touch components.

## Change text on an existing project

Open `src/data/projects.ts`, find the project by its `title`, and edit the field you want:

| Field | Where it shows |
|---|---|
| `title`, `category`, `summary` | Card and top of the project page |
| `status` | Badge: `"Completed"`, `"In Development"`, `"Prototype"` or `"Concept"` |
| `stack` + `stackLabel` | Tech tags. Use `"Built with"` for real work, `"Planned stack"` for ideas |
| `problem`, `objective`, `solution` | Paragraph sections on the project page |
| `features` | List of `{ title, description }` cards |
| `architecture` | Optional layered list. Delete the field to hide the section |
| `challenges`, `learnings` | Bullet lists. Text starting with `[PLACEHOLDER` shows in yellow italics |
| `github`, `demo` | Buttons. Leave `""` to show "not available yet" |
| `demoLabel` | Optional text for the demo button. Without it the button says "Live demo" |
| `githubNote` | Optional text when the source stays private, for example "Private repository." |
| `note` | Small grey note under the summary. Delete to hide |

## Add screenshots or a cover image

1. Put images in `public/images/projects/<slug>/` (WebP or PNG, around 1600px wide is plenty).
2. List them in `screenshots`:
   ```ts
   screenshots: [
     { src: "/images/projects/estate-frame/home.webp", alt: "Estate Frame homepage", caption: "Homepage." },
   ],
   ```
3. To use one as the card cover too, add `image` to `cover`:
   ```ts
   cover: { variant: "estate", image: { src: "/images/projects/estate-frame/home.webp", alt: "Estate Frame homepage" } },
   ```
   Without `image`, the card shows the generated artwork for that `variant`
   (`market`, `estate`, `voice`, `parking`, `restaurant` or `inventory`).

## Add a new project

Copy any project block (from `{` to `},`), paste it inside the `projects` array, then change:

- `slug`: lowercase-with-dashes. It becomes the URL: `/projects/<slug>`.
- `index`: the number shown on the card (`"06"`).
- Everything else as above.

## Remove or reorder

- **Remove:** delete the whole `{ ... },` block.
- **Reorder:** move blocks up or down. The **first** project is the big featured card on the home page.

## Check your change

```bash
npm run dev     # preview at http://localhost:3000
npm run build   # must pass before you push
```

Then commit and push. Vercel redeploys automatically.

You can also edit directly on GitHub: open `src/data/projects.ts`, click the pencil icon, edit, and commit.
