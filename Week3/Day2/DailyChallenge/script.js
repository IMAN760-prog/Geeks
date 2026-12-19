let form = document.getElementById("libform");

let story = document.getElementById("story");

let shuffleButton = document.getElementById("shuffle");

let words = null;
let currentIndex = -1;


let stories = [

    function(words) {
        return words.person + " found a " + words.adjective + " " +
        words.noun + " in " + words.place + " and decided to " +
        words.verb + "!";
    },

    function(words) {
        return "One day, " + words.person + " went to " +
        words.place + " with a " + words.adjective + " " +
        words.noun + " and started to " + words.verb + ".";
    },

    function(words) {
        words.person + " was in " + words.place +
        " when a " + words.adjective + " " + words.noun +
        " appeared and began to " + words.verb + "!";
    },

    function(words) {
        "Yesterday, " + words.person + " took a " +
        words.adjective + " " + words.noun + " to " +
        words.place + " to " + words.verb + ".";
    }

];

function generateStory() {

    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * stories.length);
    } while (randomIndex === currentIndex);

    currentIndex = randomIndex;

    story.textContent = stories[currentIndex](words);

}



form.addEventListener("submit", function(event) {

    event.preventDefault();

    let noun = document.getElementById("noun").value.trim();
    let adjective = document.getElementById("adjective").value.trim();
    let person = document.getElementById("person").value.trim();
    let verb = document.getElementById("verb").value.trim();
    let place = document.getElementById("place").value.trim();

    if (
        noun === "" ||
        adjective === "" ||
        person === "" ||
        verb === "" ||
        place === ""
    ) {
        alert("Please fill in all the fields!");
        return;
    }

    words = {
        noun: noun,
        adjective: adjective,
        person: person,
        verb: verb,
        place: place
    };
    generateStory();

});

shuffleButton.addEventListener("click", function() {

    if (words === null) {
        alert("Please generate a story first!");
        return;
    }

    generateStory();

});
