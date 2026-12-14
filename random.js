const cardBox = document.querySelector("#cardBox");
const moreButton = document.querySelector("#shuffle");

function shuffle() {
  return Math.floor(Math.random() * 1025) + 1;
}

async function loadPokemon() {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${id}`,
);

if (!response.ok) {
    throw new Error("couldn't find pokémon");
}

const data = await response.json();

  return pokemonDetails;
}
