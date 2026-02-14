const submitBtn = document.querySelector("#submitBtn");
const yesContainer = document.querySelector("#yesContainer");
const myCard = document.querySelector("#myCard");

function hideCard() {
  myCard.style.display = "none";
}

function showCard() {
  yesContainer.style.display = "block";
}

submitBtn.addEventListener("click", function(){
    // myCard.style.display = "none";      // hide first card
    // yesContainer.style.display = "block"; // show second card

    hideCard();
    showCard();
});



const noBtn = document.querySelector("#noBtn");

noBtn.addEventListener("mouseenter", moveButton);

// Fixed 300px Area
function moveButton() {
    const randomX = Math.floor(Math.random() * 300);
    const randomY = Math.floor(Math.random() * 300);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Dynamic Full Screen
// function moveButton() {
//     const width = window.innerWidth;
//     const height = window.innerHeight;

//     const randomX = Math.floor(Math.random() * width);
//     const randomY = Math.floor(Math.random() * height);

//     noBtn.style.left = randomX + "px";
//     noBtn.style.top = randomY + "px";
// }
