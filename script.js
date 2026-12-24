
const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

let giftOpened = false;

giftButton.addEventListener("click", function () {

    if (!giftOpened) {

        giftMessage.style.display = "block";
        giftButton.innerHTML = "💝<span>Gift opened!</span>";

        giftOpened = true;

    } else {

        giftMessage.style.display = "none";
        giftButton.innerHTML = "🎁<span>Tap to open!</span>";

        giftOpened = false;
    }

});
