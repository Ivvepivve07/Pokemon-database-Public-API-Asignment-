import { createCard } from "./cards.js";

const cardBox = document.querySelector("#cardBox");
const shuffleButton = document.querySelector("#shuffle");

function getRandomId() {
  return Math.floor(Math.random() * 1025) + 1;
}

async function loadPokemon(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

  if (!response.ok) {
    throw new Error("couldn't find pokémon");
  }

  const pokemon = await response.json();
  return pokemon;
}

async function showRandomPokemon() {
  shuffleButton.disabled = true;
  try {
    const pokemon = await loadPokemon(getRandomId());
    cardBox.replaceChildren(createCard(pokemon));
  } catch (error) {
    console.error(error);
  } finally {
    shuffleButton.disabled = false;
  }
}

shuffleButton.addEventListener("click", showRandomPokemon);

showRandomPokemon();