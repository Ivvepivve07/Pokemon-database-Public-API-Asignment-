const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1025");

if (!response.ok) {
  throw new Error(`HTTP-fel: ${response.status}`);
}

const data = await response.json();

data.results.forEach((pokemon) => {
  console.log(pokemon.name);
  const nameBox = document.createElement("h1");
  nameBox.textContent = pokemon.name;
  document.body.append(nameBox);
});
