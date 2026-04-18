const btn = document.getElementById("btn");
const title = document.getElementById("title");

let clicked = false;

btn.addEventListener("click", () => {
    if (!clicked) {
        title.textContent = "You clicked the button!";
        btn.textContent = "Click Again";
    } else {
        title.textContent = "Hello, World!";
        btn.textContent = "Click Me";
    }

    clicked = !clicked;
});