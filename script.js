document.addEventListener("DOMContentLoaded", () => {
    const h1 = document.querySelector('h1');

    h1.onmouseover = () => {
        h1.innerHTML = 'ummm idk man i just wanna fill up space';
        h1.style.color = '#00ffcc';
    }

    h1.onmouseout = () => {
        h1.innerHTML = 'Stuff about me!!!';
        h1.style.color = '#FF3333';
    }

    const colorSelect = document.getElementById('color');
    const showBtn = document.getElementById('show-btn');

    showBtn.onclick = (event) => {
        event.preventDefault();  // prevent page reload on button click
        const selectedColor = colorSelect.value;

        if (selectedColor) {
            document.body.style.backgroundColor = selectedColor;
        } else {
            alert('Please select a color first!');
        }
    };
});