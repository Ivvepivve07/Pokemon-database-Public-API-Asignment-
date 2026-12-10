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

  console.log(data);

  data.results.forEach((pokemon) => {
    console.log(pokemon);

    const id = pokemon.url.split("/").at(-2);

    const card = document.createElement("article");
    card.classList.add("card");

    const name = document.createElement("h2");
    name.textContent = pokemon.name;

    const image = document.createElement("img");
    image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    image.alt = pokemon.name;
    image.classList.add("sprite");

    card.append(name, image);
    cardBox.append(card);
  });

  offset += 20;
}

moreButton.addEventListener("click", loadPokemon);

lessButton.addEventListener("click", () => {
  if (offset <= 20) return;

  for (let i = 0; i < 20; i++) {
    cardBox.lastElementChild.remove();
  }
  offset -= 20;
});

loadPokemon();
