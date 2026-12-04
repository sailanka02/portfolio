# Sai Prashanth Lanka — Portfolio

Personal portfolio site live at [saiprashanthlanka.com](https://saiprashanthlanka.com).

Built with Next.js (App Router, static export), Tailwind CSS, shadcn/ui (Radix), Framer Motion and Swiper.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm run lint
```

## Structure

- `app/` — routes: home, `services`, `resume`, `work`, `contact`
- `components/` — layout, navigation, transitions and UI primitives (`components/ui`)
- `lib/` — shared helpers and nav links
- `public/assets/` — resume PDF, photo and project images

The contact form submits to [Web3Forms](https://web3forms.com).
