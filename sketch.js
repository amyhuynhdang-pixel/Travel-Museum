function changeBg(place) {
    let body = document.body;

    if (place === "Da Nang") {
        body.style.backgroundImage = "url('Travel Museum/images/dragonbridge.jpg')";
    } else if (place === "rio") {
        body.style.backgroundImage = "url('Travel Museum/images/riochristtheredeemerstatue.jpg')";
    } else if (place === "venice") {
        body.style.backgroundImage = "url('Travel Museum/images/veniceRialtoBridge1.jpg')";
    }

    body.style.backgroundSize = "cover";
    body.style.backgroundPosition = "center";
}