async function fetchAll(urls) {
  try {
    // 1. Skapa en array av fetch-promises och parsa JSON direkt för varje svar
    const requests = urls.map(url => 
      fetch(url).then(response => {
        if (!response.ok) {
          throw new Error(`HTTP-fel! Status: ${response.status}`);
        }
        return response.json();
      })
    );

    // 2. Vänta in att alla anrop och JSON-konverteringar blir klara
    const data = await Promise.all(requests);
    return data;
  } catch (error) {
    console.error('Kunde inte hämta Pokémon:', error);
    throw error;
  }
}

// Användning:
const urls = [
  'https://pokeapi.co/api/v2/pokemon'
];

fetchAll(urls).then(results => {
  console.log(results); // [postData, userData]
});
