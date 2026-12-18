# SHANKARA — shankarahomes.com

The studio's website. One page: a full-bleed monograph where every section is a
photograph and the content rides over it, with reading sheets for the three
residences and the journal entries.

Static — no server, no database, no PHP. It is a Next.js project that exports to
plain HTML, CSS, JS and images.

## Layout

| Path | What it is |
|---|---|
| `app/page.tsx` | all the content and markup |
| `app/globals.css` | all the styling, including the scroll choreography |
| `app/Interactions.tsx` | everything the page does once it is in a browser |
| `app/layout.tsx` | page metadata, social cards, and the business schema search engines read |
| `public/img/` | the photographs |
| `out/` | **the built site — this is what goes on the server** |

`out/` is committed on purpose, so the host can deploy straight from this
repository without building anything.

## Changing something

```bash
npm ci          # once
npm run build   # rewrites out/
```

Then commit both your source change and the rebuilt `out/`.

## Deploying

The contents of `out/` go into `public_html` on the hosting account. Nothing
else from this repository belongs on the server.

## Two things to know before editing

**The copy follows a house style.** Some words are deliberately absent —
luxury, luxurious, world-class, dream home, turnkey, bespoke, state-of-the-art,
stunning, elevate. The site says residence, home, client, craft, making; never
construction, builder, contractor or customer. There is exactly one mention of
the United States on the whole site, in the founder line, and it should stay
that way.

**Every photograph carries a specification caption** — place, materials,
status. That is the design system, and it is also how the required disclosure
about the imagery is carried. If you add a picture, give it a caption in the
same form.

## Three CSS traps already paid for

- `overflow-x: hidden` on `body` silently disables `position: sticky` for the
  whole document. Use `clip`.
- `inset: auto` written after `top: 0` in the same block resets it.
- A clip-path wipe applied to the element an IntersectionObserver is watching
  can never fire, because an element clipped to zero area reports no
  intersection. Put the clip on an inner child.

## Still open

- The hero video slot: `app/page.tsx` names it in `data-src`. Clear that
  attribute to ship without any video; nothing else changes.
- The Begin form opens the visitor's mail client. Point it at a real endpoint
  in the `submit` handler in `Interactions.tsx`.
- Fonts load from Google. On a machine with access, `next/font` would self-host
  them and make the first paint faster.
