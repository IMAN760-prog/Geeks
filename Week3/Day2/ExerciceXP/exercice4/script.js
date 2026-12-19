let form = document.getElementById("MyForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let radius = document.getElementById("radius").value;

    radius = Number(radius);

    let volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

    document.getElementById("volume").value = volume.toFixed(2);

});
