/* fetch("https://pokeapi.co/api/v2/pokemon/pikachu" )
.then(response => {

if(!response.ok){
    throw new Error("Network response was not ok");
}

return response.json();
})

.then(data => {
    console.log(data.id);
   
})

.catch(err => console.log(err));
 */ 
document.getElementById("searchButton").addEventListener("click", fetchPokemonData);

async function fetchPokemonData() {
    try {
        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        if (!pokemonName) {
            console.error("Please enter a Pokémon name");
            return;
        }

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if (!response.ok) {
            throw new Error("Pokémon not found");
        }

        const data = await response.json();
        console.log("Pokémon ID:", data.id);
        console.log("Name:", data.name);
        console.log("Sprite:", data.sprites.front_default);

        // Show Pokémon image
        const img = document.getElementById("pokemonImage");
        img.src = data.sprites.front_default;
        img.style.display = "block";

    } catch (error) {
        console.error("Error fetching Pokémon data:", error.message);
    }
}
