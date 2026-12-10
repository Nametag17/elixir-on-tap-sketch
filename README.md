# Elixir on Tap — design sketch

Static design sketch of a new Elixir on Tap website (draft-cocktail catering for events, Panamá), for client review. Front page, plus the Arma tu Barra mixer it leads to.

- Spanish first; English at `en/`. The mixer is at `arma-tu-barra/` in Spanish and `en/build-your-barra/` in English.
- The Barra is the four-tap tower: fill it from the hero, the classics or the mixer, and it follows you from page to page (kept in the browser).
- The quote request runs as a demo, from the Barra to "recibida". Nothing is sent or charged.
- A full-screen 18+ check opens each visit. Skip it for review with `?edad=18`; add `&barra=ejemplo` to see a filled Barra.
- The mixer (`arma-tu-barra/`) is the playful version: a "Sorpréndeme" tap that builds a random drink, a shake you do by hand (drag the glass, or shake the phone), a wash of the drink's colour, a name sticker and a shareable drink card. The "Modo fiesta" switch starts on; reduced motion turns it off.
- Both mixer pages are thin shells over one engine: `assets/mixer.js` (its words for both languages are in the `TX` table) and `assets/mixer.css`. The page's `<html lang>` picks the language.
- Mixer review states (either language): `arma-tu-barra/#carta`, `#crear`, `#pared`, `#mezclar`, `#barra`, `#sorpresa` (pulls the tap), `#tarjeta` (a sample drink card).
- `lab/arma-tu-barra/`, where the playful version was first shown for comparison, now redirects to the mixer.

Drink names, descriptions and photos come from Elixir's own Instagram. Ingredients, measures, prices, notice and deposit terms are examples made up for this sketch. Not the official site.
