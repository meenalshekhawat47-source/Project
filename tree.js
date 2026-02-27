class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

let root = null;

function insertNode() {
  const value = parseInt(document.getElementById("treeInput").value);
  if (!value) return alert("Enter value");

  root = insert(root, value);
  renderTree();
}

function insert(node, value) {
  if (!node) return new Node(value);

  if (value < node.value)
    node.left = insert(node.left, value);
  else
    node.right = insert(node.right, value);

  return node;
}

function renderTree() {
  document.getElementById("treeContainer").innerText =
    JSON.stringify(root, null, 2);
}

function inorder() {
  let result = [];
  traverse(root, result);
  alert("Inorder: " + result.join(", "));
}

function traverse(node, result) {
  if (!node) return;
  traverse(node.left, result);
  result.push(node.value);
  traverse(node.right, result);
}