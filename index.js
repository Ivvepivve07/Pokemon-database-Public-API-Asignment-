import { createCard } from "./cards.js";

const cardBox = document.querySelector("#cardBox");
const moreButton = document.querySelector("#more");
const lessButton = document.querySelector("#less");
const filter = document.querySelector("#filter");

const generations = {
  1: [1, 151],
  2: [152, 251],
  3: [252, 386],
  4: [387, 493],
  5: [494, 649],
  6: [650, 721],
  7: [722, 809],
  8: [810, 905],
  9: [906, 1025],
};


let offset = 0;

async function loadPokemon() {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=21&offset=${offset}`,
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

  function selectedIds(){
    const inputCheck = [...filter.querySelectorAll("input:checked")]
    .map((input) => Number(input.value),
  );

  const gens = inputCheck.length ? inputCheck : Object.keys(generations).map(Number);

  return gens
  .sort ((a, b) => a - b)
  .flatMap((gen)=>{
    const [start, end] = generations[gen];
    return Array.from({length: end - start + 1}, (_, i) => start + i);
  }); 
  }

async function getGenerations(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  
  if (!response.ok) {
    throw new Error("couldn't find pokémon");
  }

  const pokemonGeneration = await response.json();
  return pokemonGeneration;
}