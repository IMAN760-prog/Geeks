let form = document.querySelector("form");

console.log(form);

let firstName = document.getElementById("fname");
let lastName = document.getElementById("lname");

console.log(firstName);
console.log(lastName);

let firstNameInput = document.querySelector('[name="firstname"]');
let lastNameInput = document.querySelector('[name="lastname"]');

console.log(firstNameInput);
console.log(lastNameInput);

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let firstValue = firstName.value.trim();
    let lastValue = lastName.value.trim();

    if (firstValue !== "" && lastValue !== "") {

        let li1 = document.createElement("li");
        let li2 = document.createElement("li");

        li1.textContent = firstValue;
        li2.textContent = lastValue;

        let ul = document.querySelector(".usersAnswer");

        ul.appendChild(li1);
        ul.appendChild(li2);

        firstName.value = "";
        lastName.value = "";

    } else {
        alert("Please fill in both fields!");
    }

});
