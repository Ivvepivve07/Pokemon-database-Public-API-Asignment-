let offset = 0;

const cardBox = document.querySelector(".card");
const moreButton = document.querySelector("#more");
const lessButton = document.querySelector("#less");

async function showPokemon() {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`,
  );
  if (!response.ok) {
    throw new Error(`HTTP-fel: ${response.status}`);
  }
  const data = await response.json();

  data.results.forEach((pokemon) => {
    const nameBox = document.createElement("h1");
    nameBox.textContent = pokemon.name;
    nameBox.classList.add("pokeName");
    cardBox.append(nameBox);

    const imageBox = document.createElement("img");
  });

  offset += 20;
}

moreButton.addEventListener("click", () => {
  showPokemon();
});

showPokemon();
