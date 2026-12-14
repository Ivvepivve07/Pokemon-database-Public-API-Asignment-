import { createCard } from "./cards.js";

const cardBox = document.querySelector("#cardBox");
const moreButton = document.querySelector("#more");
const lessButton = document.querySelector("#less");

let offset = 0;

async function loadPokemon() {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error("couldn't find pokémon");
  }

  const data = await response.json();

  const detailedPokemon = await Promise.all(
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      if (!res.ok) {
        throw new Error(`couldn't fetch ${pokemon.name}`);
      }
      return res.json();
    }),
  );

  detailedPokemon.forEach((pokemon) => {
    cardBox.append(createCard(pokemon));
  });

  offset += 21;
}

moreButton.addEventListener("click", loadPokemon);

lessButton.addEventListener("click", () => {
  if (offset <= 21) return;

  for (let i = 0; i < 21; i++) {
    cardBox.lastElementChild.remove();
  }
  offset -= 21;
});

loadPokemon();