let stack = [];

function renderStack() {
  const container = document.getElementById("stackContainer");
  container.innerHTML = "";

  stack.forEach(value => {
    const box = document.createElement("div");
    box.className = "stack-box";
    box.textContent = value;
    container.appendChild(box);
  });
}

function push() {
  const input = document.getElementById("stackInput");
  const value = input.value;

  if (!value) {
    alert("Enter value");
    return;
  }

  stack.push(value);
  renderStack();
  input.value = "";
}

function pop() {
  if (stack.length === 0) {
    alert("Stack is empty");
    return;
  }

  stack.pop();
  renderStack();
}