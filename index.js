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

  const pokemonDetails = await Promise.all(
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

    const cardColors = pokemon.types.map(({type})=> mapColorToType(type.name));

    card.style.background =
    cardColors.length > 1
    ? `linear-gradient(45deg, ${cardColors[0]}, ${cardColors[1]})`
    : cardColors[0];

    const pokemonId = document.createElement("h1");
    pokemonId.textContent = `#${pokemon.id}`;
    pokemonId.classList.add("pokemonId");
    pokemonId.classList.add("cardText");


    const name = document.createElement("h2");
    name.textContent = pokemon.name;
    name.classList.add("pokemonName");
    name.classList.add("cardText");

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

    card.append(pokemonId, name, image, types);
    cardBox.append(card);
  });

  offset += 20;

moreButton.addEventListener("click", loadPokemon);

lessButton.addEventListener("click", () => {
  if (offset <= 20) return;

  for (let i = 0; i < 20; i++) {
    cardBox.lastElementChild.remove();
  }
  offset -= 20;
});
}

loadPokemon();
