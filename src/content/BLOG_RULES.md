# Blog drafting rules (for the scheduled drafting task)

Posts are one JSON file each in `src/content/blog/<id>.json`. Copy the fields of an existing post
(`id`, `title`, `subtitle`, `metaTitle`, `metaDescription`, `keywords`, `author`, `date`, `category`,
`readTime`, `accent`, `accentLight`, `content[]` of `paragraph` / `heading` / `blockquote`).
`id` is the URL slug: lowercase, hyphens. A post with `href` only lists a standalone static page; do not copy it as a template.
Category must be one of: Invoicing, Purchases, Inventory, Reports, Taxes.

## Hard rules
- Take the topic from the top unchecked line of `topic-queue.md`. Never invent a topic. If the queue is empty, write nothing.
- No made-up statistics, customer counts, testimonials, quotes or case studies.
- No specific GST rates, thresholds, due dates or legal rules unless the topic line supplies them. Otherwise say
  "check the current rule on the GST portal or with your accountant".
- Only describe Orvine Invoice features that exist today: GST invoices, inventory, customers, purchase invoices, sending on WhatsApp,
  reports, Free plan of 50 invoices a month. Do not mention credit notes, quotes or anything unreleased.
- 600 to 900 words. Practical, plain English for small Indian businesses. Finish with one short sentence pointing to the free account.
- `author`: "Orvine Team". `date`: today. Add `"reviewed": false`; a human sets it to true after reading.

## Output
Write ONE new JSON file, tick the topic in `topic-queue.md`, run `npm run build`, commit on branch `blog/<id>` and open a PR.
Never merge, never push to main, never deploy.
