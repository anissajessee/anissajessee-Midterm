function changeColor() {
    const colors = ['blue', 'red', 'green', 'yellow', 'orange', 'purple', 'pink'];
    const heading = document.getElementById('Heading');
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    heading.style.color = randomColor;
}
