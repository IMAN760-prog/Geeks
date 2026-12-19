let navBar = document.getElementById("navBar");

navBar.setAttribute("id", "socialNetworkNavigation");

let newLi = document.createElement("li");

let newText = document.createTextNode("Logout");

newLi.appendChild(newText);

let ul = navBar.querySelector("ul");

ul.appendChild(newLi);

let firstLi = ul.firstElementChild;
let lastLi = ul.lastElementChild;

console.log(firstLi.textContent);
console.log(lastLi.textContent);
