// console.log("JS connected!");
/* Select something -> listen to event -> change something */

const counterValue = document.getElementById("counter-value");
const counterBtn = document.querySelectorAll(".counter-btn");
const resetBtn = document.getElementById("reset-btn");

// Listen to event
let count = 0;

counterBtn.forEach(function (btn) {
    btn.addEventListener('click', function () {

        if (btn.classList.contains("increment")) {
            count++;
        } else {
            count--;
        }

        counterValue.innerText = count;
    })
})
/* Pros:
Simple
Works for your current HTML
Cons:
Fragile
If you change the text(e.g., "Plus" instead of "+"), it breaks
If you add icons, emoji, or HTML inside the button → it breaks*/

// if (btn.innerText === '+'){
//     count++;
// } else {
//     count --;
// }

// Reset button event logic
resetBtn.addEventListener('click', function () {
    count = 0;
    counterValue.innerText = count;
});
