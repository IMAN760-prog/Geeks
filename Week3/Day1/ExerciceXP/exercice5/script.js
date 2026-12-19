// PART 1
let div = document.getElementById("container");
console.log(div);

let firstUl = document.querySelectorAll(".list")[0];

let oldLi = firstUl.children[1];

let newLi = document.createElement("li");
newLi.textContent = "Richard";

firstUl.replaceChild(newLi, oldLi);



let secondUl = document.querySelectorAll(".list")[1];

secondUl.children[1].remove();

let lists = document.querySelectorAll(".list");

lists.forEach(function(ul) {
    ul.children[0].textContent = "Imane";
});


// PART 2

lists.forEach(function(ul) {
    ul.classList.add("student_list");
});


firstUl.classList.add("university", "attendance");


// PART 3
div.style.backgroundColor = "lightblue";
div.style.padding = "10px";

let allLi = document.querySelectorAll("li");

allLi.forEach(function(li) {
    if (li.textContent === "Dan") {
        li.style.display = "none";
    }
});



allLi.forEach(function(li) {
    if (li.textContent === "Richard") {
        li.style.border = "1px solid black";
    }
});



document.body.style.fontSize = "20px";


// BONUS

if (getComputedStyle(div).backgroundColor === "lightblue" ||
    getComputedStyle(div).backgroundColor === "rgb(173, 216, 230)") {

    alert("Hello Imane and Richard");
}
