let planets = [
    {
        name: "Mercury",
        color: "gray",
        moons: 0
    },
    {
        name: "Venus",
        color: "orange",
        moons: 0
    },
    {
        name: "Earth",
        color: "blue",
        moons: 1
    },
    {
        name: "Mars",
        color: "red",
        moons: 2
    },
    {
        name: "Jupiter",
        color: "orange",
        moons: 95
    },
    {
        name: "Saturn",
        color: "gold",
        moons: 146
    },
    {
        name: "Uranus",
        color: "lightblue",
        moons: 28
    },
    {
        name: "Neptune",
        color: "darkblue",
        moons: 16
    }
];


let section = document.querySelector(".listPlanets");


planets.forEach(function(planet) {

    let planetDiv = document.createElement("div");

    planetDiv.classList.add("planet");

    planetDiv.style.backgroundColor = planet.color;

    planetDiv.textContent = planet.name;

    section.appendChild(planetDiv);


    // BONUS: Create moons

    for (let i = 0; i < planet.moons; i++) {

        let moon = document.createElement("div");

        moon.classList.add("moon");

        planetDiv.appendChild(moon);

    }

});
