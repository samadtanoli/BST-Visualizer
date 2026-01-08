class Node {
    constructor(value, x, y) {
        this.value = value;
        this.left = null;
        this.right = null;
        this.x = x;
        this.y = y;
    }
}

let root = null;
const svg = document.getElementById("tree");
const levelGap = 70;

function insert() {
    const value = parseInt(document.getElementById("valueInput").value);
    if (isNaN(value)) return;

    if (!root) {
        root = new Node(value, svg.clientWidth / 2, 40);
    } else {
        insertNode(root, value, svg.clientWidth / 4);
    }

    svg.innerHTML = "";
    drawTree(root);
}

function insertNode(node, value, gap) {
    if (value < node.value) {
        if (!node.left) {
            node.left = new Node(value, node.x - gap, node.y + levelGap);
        } else {
            insertNode(node.left, value, gap / 2);
        }
    } else {
        if (!node.right) {
            node.right = new Node(value, node.x + gap, node.y + levelGap);
        } else {
            insertNode(node.right, value, gap / 2);
        }
    }
}

function drawTree(node) {
    if (!node) return;

    if (node.left) {
        drawLine(node, node.left);
        drawTree(node.left);
    }

    if (node.right) {
        drawLine(node, node.right);
        drawTree(node.right);
    }

    drawNode(node);
}

function drawNode(node) {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", node.x);
    circle.setAttribute("cy", node.y);
    circle.setAttribute("r", 20);
    circle.setAttribute("class", "node");

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", node.x);
    text.setAttribute("y", node.y);
    text.setAttribute("class", "node-text");
    text.textContent = node.value;

    svg.appendChild(circle);
    svg.appendChild(text);
}

function drawLine(parent, child) {
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", parent.x);
    line.setAttribute("y1", parent.y + 20);
    line.setAttribute("x2", child.x);
    line.setAttribute("y2", child.y - 20);
    line.setAttribute("class", "line");

    svg.appendChild(line);
}