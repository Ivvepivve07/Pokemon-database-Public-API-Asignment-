const cardBox = document.querySelector("#cardBox");
const moreButton = document.querySelector("#more");
const lessButton = document.querySelector("#less");

let offset = 0;

const colorMapping = {
  grass: "#78c850",
  fire: "#f08030",
  water: "#6890f0",
  bug: "#a8b820",
  normal: "#a8a878",
  poison: "#a040a0",
  electric: "#f8d030",
  ground: "#e0c068",
  fairy: "#ee99ac",
  fighting: "#c03028",
  psychic: "#f85888",
  rock: "#b8a038",
  ghost: "#705898",
  ice: "#98d8d8",
  dragon: "#7038f8",
  dark: "#705848",
  steel: "#b8b8d0",
  flying: "#a890f0",
};

function mapColorToType(type){
return colorMapping[type]
}

async function loadPokemon() {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`,
  );

  if (!response.ok) {
    throw new Error("couldn't find pokémon");
  }

  const data = await response.json();

<<<<<<< HEAD
  const detailedPokemon = await Promise.all(
=======
  const pokemonDetails = await Promise.all(
>>>>>>> 30bca72 (testing)
    data.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      if (!res.ok) {
        throw new Error(`couldn't fetch ${pokemon.name}`);
      }
      return res.json();
    }),
  );

  pokemonDetails.forEach((pokemon) => {
    const card = document.createElement("article");
    card.classList.add("card");

    const name = document.createElement("h2");
    name.textContent = pokemon.name;
    name.classList.add("pokemonName");

    const image = document.createElement("img");
    image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
    image.alt = pokemon.name;
    image.classList.add("sprite");

    const types = document.createElement("ul");
    types.classList.add("types");

    pokemon.types.forEach(({ type }) => {
      const li = document.createElement("li");
      li.textContent = type.name;
      li.classList.add("type");
      li.style.backgroundColor = mapColorToType(type.name);
      types.append(li);
    });

    card.append(name, image, types);
    cardBox.append(card);
  });

  offset += 20;
}

loadPokemon();
