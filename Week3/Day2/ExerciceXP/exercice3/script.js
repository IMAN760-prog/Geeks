let allBoldItems;

function getBoldItems() {

    allBoldItems = document.querySelectorAll("p strong");

}

function highlight() {

    allBoldItems.forEach(function(item) {
        item.style.color = "blue";
    });

}

function returnItemsToDefault() {

    allBoldItems.forEach(function(item) {
        item.style.color = "black";
    });

}

let paragraph = document.querySelector("p");

getBoldItems();

paragraph.addEventListener("mouseover", highlight);

paragraph.addEventListener("mouseout", returnItemsToDefault);
