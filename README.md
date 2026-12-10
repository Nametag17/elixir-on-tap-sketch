# Elixir on Tap — design sketch

Static design sketch of a new Elixir on Tap website (draft-cocktail catering for events, Panamá), for client review. Front page, plus the Arma tu Barra mixer it leads to.

- Spanish first; English at `en/`. The mixer is in Spanish for now.
- The Barra is the four-tap tower: fill it from the hero, the classics or the mixer, and it follows you from page to page (kept in the browser).
- The quote request runs as a demo, from the Barra to "recibida". Nothing is sent or charged.
- A full-screen 18+ check opens each visit. Skip it for review with `?edad=18`; add `&barra=ejemplo` to see a filled Barra.
- Mixer review states: `arma-tu-barra/#carta`, `#crear`, `#pared`, `#mezclar`, `#barra`; `?modo=fiesta` turns on the over-the-top layer.
- `lab/arma-tu-barra/` is a more playful version of the mixer, for comparison. It adds a "Sorpréndeme" tap that builds a random drink, a shake you do by hand (drag the glass, or shake the phone), a wash of the drink's colour, a name sticker and a shareable drink card. Its "Modo fiesta" switch starts on. Extra review states: `#sorpresa` and `#tarjeta`. It is generated from the main mixer by a build script, so edit the main mixer first.

Drink names, descriptions and photos come from Elixir's own Instagram. Ingredients, measures, prices, notice and deposit terms are examples made up for this sketch. Not the official site.
