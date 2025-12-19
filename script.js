
const text = document.getElementById('text-diplay');
const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
    let value = text.textContent;
    console.log(value)
    if (value === "off") {
        text.textContent = "on";
        text.style.backgroundPositionX = "left";
    } else {
        text.textContent = "off";
        text.style.backgroundPositionX = "right";
    }
})



