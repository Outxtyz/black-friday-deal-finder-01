# Black Friday Deal Check

[![make.fun](https://make.fun/api/badge/competition/black-friday-deal-finder-01)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun](https://make.fun/api/badge/competition/black-friday-deal-finder-01/entries)](https://make.fun/bounty/black-friday-deal-finder-01)
[![make.fun](https://make.fun/api/badge/competition/black-friday-deal-finder-01/prize)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with real prices, checked on the
store page on 28 November 2026 — and an honest verdict on each one.

## What it is

28 deals from Amazon, Best Buy, Walmart, Target, Dell and Crutchfield, in six
categories (TVs, Laptops, Audio, Gaming, Tablets, Smart Home). Every deal shows:

- the product and the store, with a link straight to the store page
- the sale price and the store's own usual price, with the saving in dollars and percent
- the date the price was checked (28 November 2026)
- a verdict — **New low**, **Strong deal** or **Okay deal** — with the evidence for it

Search, filter by category, store and minimum discount, and sort by best deal,
biggest discount, biggest saving or price. The same product across stores is
flagged on the card (for example, the Samsung S90H is $1,397.99 at both
Crutchfield and Amazon, and AirPods Pro 3 are $149 at both Amazon and Walmart).

## How a verdict is decided

- **New low** — the lowest price we have seen for the item, or the deepest cut
  in its category. A real Black Friday price, not a markup with a sticker on it.
- **Strong deal** — a genuine saving on a current model. Worth buying now.
- **Okay deal** — a real discount, but a small one for Black Friday.

Every "usual" price is the store's own regular, comparable or list price for
the same item. If we could not see a price on the store page, the deal is not
listed. Prices move fast on Black Friday weekend — the store page is the final
word, and each card links straight to it.

## Run it

The site is plain static files in `app/` — no build step, no network requests
at runtime. Serve it locally and open it in a browser:

```sh
node serve.ts        # serves app/ on http://localhost:8080
```

Or open `app/index.html` directly. It works on desktop and on a phone.

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored make.fun
library in `vendor/makefun-frontend.ts`, which is copied from the kit unchanged:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this finder is different

Most deal roundups copy a feed. This one was built by reading the store pages:
each of the 28 prices was verified on 28 November 2026, and the verdict on
each card names the evidence — an all-time low, a doorbuster, a marketplace
seller, a base config that was selling out. When a "deal" was only 7% off, the
card says so instead of dressing it up.

## License

MIT — see `LICENSE`.
