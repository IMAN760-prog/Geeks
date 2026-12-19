let h1 = document.querySelector("h1");

console.log(h1);

let article = document.querySelector("article");

let lastParagraph = article.querySelector("p:last-of-type");

lastParagraph.remove();

let h2 = document.querySelector("h2");

h2.addEventListener("click", function() {
    h2.style.backgroundColor = "red";
});

let h3 = document.querySelector("h3");

h3.addEventListener("click", function() {
    h3.style.display = "none";
});

let button = document.getElementById("boldButton");

button.addEventListener("click", function() {
    let paragraphs = document.querySelectorAll("p");

    paragraphs.forEach(function(paragraph) {
        paragraph.style.fontWeight = "bold";
    });
});


// 6. BONUS: Random font size when hovering over h1
h1.addEventListener("mouseover", function() {
    let randomSize = Math.floor(Math.random() * 101);

    h1.style.fontSize = randomSize + "px";
});


// 7. BONUS: Fade out the second paragraph when hovering
let secondParagraph = document.querySelectorAll("p")[1];

secondParagraph.addEventListener("mouseover", function() {
    secondParagraph.classList.add("fade");
});
