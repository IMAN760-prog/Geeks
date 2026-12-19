let allBooks = [
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        image: "..ima/image1.jfif",
        alreadyRead: true
    },
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        image: "..ima/image2.jfif",
        alreadyRead: false
    }
];


let section = document.querySelector(".listBooks");



allBooks.forEach(function(book) {

    let div = document.createElement("div");

    let details = document.createElement("p");

    details.textContent = book.title + " written by " + book.author;

    let img = document.createElement("img");

    img.src = book.image;
    img.style.width = "100px";

    if (book.alreadyRead === true) {
        details.style.color = "red";
    }

    div.appendChild(details);
    div.appendChild(img);

    section.appendChild(div);

});
