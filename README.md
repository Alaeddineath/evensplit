# EvenSplit

Split shared costs with friends, roommates or a trip group, and see exactly who pays whom to settle up.

EvenSplit is a single web page. There is no account, no server and no install: open `index.html` in any browser and start adding people and expenses. Everything is saved in your browser, and nothing is sent anywhere.

## What it does

- **Add people and expenses.** Enter what was bought, how much, and who paid.
- **Split it fairly.** Tick who shares each expense. Give someone a weight of 2 if they take a double share (two nights instead of one, a bigger portion, a couple counted as two).
- **Exact to the cent.** Amounts are handled in whole cents, so the shares always add up to the total. Leftover cents are spread so nothing gets lost.
- **Settle up in a few transfers.** EvenSplit nets everything out and lists the payments to make, for example "Lina pays Sara 3 000.00". A group of N people never needs more than N − 1 transfers, and two people who owe each other the same amount are paired directly.
- **Share it.** "Copy share link" puts the whole group in a link (inside the part after `#`, which browsers never send to a server). Anyone who opens it sees the same group. "Copy summary" gives a short text to paste in your group chat.
- **Keep it.** Export the group to a `.json` file and import it later, on any device.
- **Any currency.** Type the label you use (DA, €, $…). It accepts amounts like `1500`, `12.50`, `12,50` or `3 000,50`.
- **English, Français, العربية.** Pick a language at the top. Arabic switches the whole layout to right-to-left. Your choice is remembered, and on a first visit the app follows your browser's language.
- Works on phones, and follows your system's light or dark mode.

## Run it

Easiest: download the repository and double-click `index.html`.

Or serve the folder locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

To publish it for free, turn on GitHub Pages for this repository (Settings → Pages → deploy from the main branch). The app is plain HTML and JavaScript, so it works there as is.

## How the settling works

1. Each expense adds its full amount to the payer's balance and takes each person's share away from theirs. Positive means you are owed money, negative means you owe.
2. Pairs whose amounts match exactly are settled with one payment each.
3. Then the person who owes the most pays the person who is owed the most, as much as one of them needs, and that repeats until everyone is at zero.

Every payment in step 3 brings at least one person to zero, which is why the list never has more than N − 1 payments.

The logic is in [`split.js`](split.js), with no dependencies, so you can reuse it in another project.

## Tests

Needs Node.js 18 or newer.

```bash
npm test
```

The tests cover amount parsing, exact cent splitting, balances, and 300 random groups that check every settle-up list brings everyone to exactly zero in at most N − 1 payments. They also check that share links survive names like "Béjaïa", and that every French and Arabic string exists and keeps its placeholders.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The app: layout, styles and screen logic |
| `split.js` | Money maths: parsing, splitting, balances, settling, share links |
| `i18n.js` | Translations (English, French, Arabic) and language detection |
| `test/split.test.js` | Tests for `split.js` |
| `test/i18n.test.js` | Tests for the translations |

## License

MIT
