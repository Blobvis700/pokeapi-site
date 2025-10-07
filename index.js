const P = new Pokedex.Pokedex();
const searchParams = new URLSearchParams(window.location.search);

if (searchParams.has("searchQuery")) {
    let value = searchParams.get("searchQuery");
    P.getPokemonByName(value)
        .then(result => parsePokemon(result))
        .catch(err => {
            $("#poke_response").html("<h1>Pokemon Not Found</h1>");
        });

}

function parsePokemon(result) {
    console.log(result);

    let template = $("#template").clone();

    template.show();
    template.find("#name").html(result.name);
    template.find("#image").attr("src", result.sprites.other['official-artwork'].front_default);
    template.appendTo("#poke_response");
    result.types.forEach((type) => {
        console.log(type);
        let typeDiv = document.createElement("div");
        typeDiv.classList.add("btn", "ms-2", type.type.name);

        typeDiv.innerHTML = type.type.name;

        template.find("#types").append(typeDiv);
        
    });

    // kijken hoe dik en lang de ponkermons zijn
    template.find("#weight-value").html(`${result.weight / 10} kg`);
    template.find("#height-value").html(`${result.height / 10} m`);

    //moves van de ponkermons

    result.moves.slice(0, 20).forEach((move) => {
        console.log(move);
        let moveDiv = document.createElement("div");
        moveDiv.classList.add("badge", "bg-secondary", "m-1");

        moveDiv.innerHTML = move.move.name;

        template.find("#move-list").append(moveDiv);

    });

    // de abilities van de ponkermonties
    result.abilities.slice(0, 20).forEach((ability) => {
        console.log(ability)
        let abilityDiv = document.createElement("div");
        abilityDiv.classList.add("badge", "bg-info", "m-1");

        abilityDiv.innerHTML = ability.ability.name;

        template.find("#ability-list").append(abilityDiv);
    });
    // evolutie lijnen hier>
    // fetch(result.species.url)
    //     .then(res => res.json())
    //     .then(speciesData => {
    //         fetch(speciesData.evolution_chain.url)
    //         .then(res => res.json())
    //         .then(evolutionData => {
    //             displayEvolutions(evolutionData.chain, template.find("#evolution-list"));
    //     });

    // });

    //nu ga ik de base stats proberen toe te voegen:
    result.stats.forEach((statInfo) => {

        console.log(statInfo);

        let statDiv = document.createElement("div");
        statDiv.classList.add("d-flex", "justify-content-between", "my-1");

        let statName = document.createElement("span");
        statName.innerHTML = statInfo.stat.name.toUpperCase();

        let statValue = document.createElement("span");
        statValue.innerHTML = statInfo.base_stat;

        statDiv.appendChild(statName);
        statDiv.appendChild(statValue);
        
        template.find("#stat-list").append(statDiv);
    });

    //total stats dinges
     let totalStat = result.stats.reduce((total, statInfo) => total + statInfo.base_stat, 0);

        let totalDiv = document.createElement("div");
        totalDiv.classList.add("fw-bold", "mt-2");
        totalDiv.innerHTML = `Total Stats: ${totalStat}`;

        template.find("#stat-list").append(totalDiv);

    //audio van het geluid dinges

    if (result.cries && result.cries.latest) {
        let cryButton = document.createElement("button");
        cryButton.innerHTML = "Hoor de cry";
        cryButton.classList.add("btn", "btn-warning", "mt-2");

        let audio = new Audio(result.cries.latest);
        cryButton.onclick = () => {audio.play()};

        template.append(cryButton);
    }
}
    


// function displayEvolutions(chain, container) {
//     let evoDiv = document.createElement("div");
//     evoDiv.classList.add("card");

//     let evoName = document.createElement("h6");
//     evoName.innerHTML = chain.species.name;
//     evoDiv.appendChild(evoName);

//     fetch(`https://pokeapi.co/api/v2/pokemon/${chain.species.name}`)
//     .then(res => res.json())
//     .then(pokemonData =>