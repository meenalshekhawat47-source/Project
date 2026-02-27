let linkedList = [];

function render() {
  const container = document.getElementById("linkedListContainer");
  container.innerHTML = "";

  linkedList.forEach((val, index) => {
    const node = document.createElement("div");
    node.className = "ll-node";
    node.innerHTML = val + (index < linkedList.length - 1 ? " →" : "");
    container.appendChild(node);
  });
}

function insertStart() {
  const value = document.getElementById("llInput").value;
  if (!value) return alert("Enter value");

  linkedList.unshift(value);
  render();
}

function insertEnd() {
  const value = document.getElementById("llInput").value;
  if (!value) return alert("Enter value");

  linkedList.push(value);
  render();
}

function deleteNode() {
  if (linkedList.length === 0) return alert("List empty");

  linkedList.pop();
  render();
}