# How to contribute

The best contribution is a link that changed how you work, with one sentence about why. A dead link or a wrong year is just as welcome.

## Rules for links

1. **Read it first.** The "why" sentence must say something that only a reader of the page would know.
2. **Seven links for each section.** If a section is full, say which link yours replaces and why it is better. This rule keeps the list short enough to use.
3. **Say if you are connected to it.** You wrote it, sell it, work there or were paid: write that in the pull request. Hidden connections are a reason to say no.
4. **No product pages.** A vendor's article can stay if it is useful to someone who never buys the product.
5. **No login walls.** Paid books are fine and are marked as paid.

## Add or change a link

All links live in [data/resources.yml](data/resources.yml). The lists in the README are generated, so do not edit them by hand.

```yaml
- title: "Good engineering strategy is boring"
  url: https://lethain.com/good-engineering-strategy-is-boring/
  author: "Will Larson"
  year: 2020
  time: 10
  cost: Free
  size: Any
  why: "Write five design documents, then pull the strategy out of what they have in common."
```

| Field | What to write |
|---|---|
| `year` | Year it was published or last updated. Leave it out if the page does not say |
| `time` | Minutes, at about 230 words a minute. Or `short`, `reference` or `book` |
| `cost` | `Free`, `Free online`, `Free, limited views` (the site asks for an account after a few articles), `Free preview, paid`, `Free and paid`, `Paid` or `See site` |
| `size` | `Any`, `Small` (up to about 20 engineers), `Growing` (about 20 to 150) or `Large`. Used by the filter on the website |
| `start` | `true` on the one link in each section that people should read first |
| `why` | One or two plain sentences, 140 characters at most |

Then run:

```sh
npm ci
npm run build   # checks the rules and writes the README
npm run site    # builds the website into dist/
npm run links   # opens every link, takes about a minute
```

## Rules for templates

Keep a template short enough to fill in within one sitting. Include an example, and say that it is made up. Do not invent statistics, quotes or company stories.

## License

Your contribution is shared under [CC BY 4.0](LICENSE), like the rest of this repo.
