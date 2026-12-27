# Alazar Damena: portfolio

Personal site of Alazar Damena Girma, full-stack developer in Addis Ababa, Ethiopia.

Live site: [alazarda-portfolio.vercel.app](https://alazarda-portfolio.vercel.app/)

## Stack

- React 19, TypeScript and Vite
- Plain CSS in `src/index.css`, with light and dark themes
- A Vercel serverless function (`api/send.js`) that emails contact form messages through Resend

## Editing the content

Projects, jobs, skills and links are in `src/data.ts`. The hero, the e-Hisaab section, education
and certifications are in their components under `src/components`. The CV is
`public/Alazar_Damena_CV.pdf`; replace that file to update it.

The woven pattern (`src/components/Tibeb.tsx`) is inspired by tibeb, the patterned band on
Ethiopian cotton cloth.

## Running it

```
npm install
npm run dev      # site only
vercel dev       # site and contact form
npm run build
npm run lint
```

The contact form needs two environment variables, in `.env.local` and in the Vercel project settings:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_EMAIL` | Address that receives messages |

Never commit these values.

## License

The code is available for reference. The content, images, CV and personal information are not licensed for reuse.
