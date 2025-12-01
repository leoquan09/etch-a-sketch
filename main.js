let container = document.querySelector('.container');
const gridSide = 600;

container.style.width = `${gridSide}px`;
container.style.height = `${gridSide}px`;

function makeGrid(size) {
    let total = size * size;
    container.textContent = '';

    for (let i = 1; i <= total; i++) {
        const cell = document.createElement('div');
        cell.style.border = '1px solid black';
        cell.style.height = `${(gridSide/size)-2}px`;
        cell.style.width = `${(gridSide/size)-2}px`;
        cell.style.margin = 0 + 'px';
        cell.classList.add('cell');
        container.appendChild(cell);
    }

    let cells = document.querySelectorAll('.cell');
    cells.forEach(cell => {
        cell.addEventListener('mouseover', () => {
            cell.style.backgroundColor = randomColor();
    })
})
}

makeGrid(10);

function changeSize() {
    let newSize = prompt('Enter new size');
    makeGrid(newSize);
}

function randomColor() {
  let r = Math.floor(Math.random() * 256); // Red component (0-255)
  let g = Math.floor(Math.random() * 256); // Green component (0-255)
  let b = Math.floor(Math.random() * 256); // Blue component (0-255)
  return `rgb(${r}, ${g}, ${b})`;
}

let btn = document.querySelector('.btn');
btn.addEventListener('click', changeSize);

