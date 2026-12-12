# brizuelayeah.github.io

Personal portfolio of Óscar Brizuela, published at https://brizuelayeah.github.io (English) and https://brizuelayeah.github.io/es/ (Spanish).

Built with [Astro](https://astro.build) as a static site and deployed by GitHub Actions on every push to `main`.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run check    # type check
```

## Editing content

All content lives in `src/data/`. Text that appears on the page is written as `{ en: '...', es: '...' }`.

| File | What it holds |
| --- | --- |
| `profile.ts` | Name, intro, photo, social links, contact form key |
| `experience.ts` | Jobs: company, logo, roles, dates, location, what I learnt, technologies |
| `education.ts` | Institutions, studies (master, bachelor, school) and their study plans |
| `languages.ts` | Spoken languages |
| `projects.ts` | Projects, tagged `personal`, `business` or `college` |
| `technologies.ts` | Every technology that can be listed, with the source of its coloured logo |

College projects name their subject with `course.subject.en` exactly as in the study plan; the education page links the two and the build fails if a subject is missing.

Technology logos live in `public/tech/`. After adding a technology to `technologies.ts`, run `npm run icons` to generate its SVG from devicon, Iconify or Simple Icons (or drop a file in `public/tech/` and use `file:<name>`).

Images go in `src/assets/` (logos in `logos/`, photos in `photos/`) and are imported at the top of the data file that uses them. Interface text (headings, labels) is in `src/i18n/ui.ts`.

## Contact form

The form posts to [Web3Forms](https://web3forms.com). Create an access key there with the inbox that should receive messages, and paste it into `web3formsKey` in `src/data/profile.ts`.
