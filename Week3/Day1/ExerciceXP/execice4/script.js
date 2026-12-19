function hotelCost(nights) {
    return nights * 140;
}

function planeRideCost(destination) {
    if (destination.toLowerCase() === "london") {
        return 183;
    } else if (destination.toLowerCase() === "paris") {
        return 220;
    } else {
        return 300;
    }
}

function rentalCarCost(days) {
    let price = days * 40;

    if (days > 10) {
        price *= 0.95;
    }

    return price;
}

function totalVacationCost() {
    let nights = Number(prompt("How many nights?"));
    let destination = prompt("What is your destination?");
    let days = Number(prompt("How many days for the car?"));

    let hotel = hotelCost(nights);
    let plane = planeRideCost(destination);
    let car = rentalCarCost(days);

    let total = hotel + plane + car;

    console.log("Hotel: $" + hotel);
    console.log("Plane: $" + plane);
    console.log("Car: $" + car);
    console.log("Total: $" + total);

    return total;
}

totalVacationCost();