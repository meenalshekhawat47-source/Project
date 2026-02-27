let queue = [];

function renderQueue() {
  const container = document.getElementById("queueContainer");
  container.innerHTML = "";

  queue.forEach(value => {
    const box = document.createElement("div");
    box.className = "queue-box";
    box.textContent = value;
    container.appendChild(box);
  });
}

function enqueue() {
  const input = document.getElementById("queueInput");
  const value = input.value;

  if (!value) return alert("Enter value");

  queue.push(value);
  renderQueue();
  input.value = "";
}

function dequeue() {
  if (queue.length === 0) return alert("Queue empty");

  queue.shift();
  renderQueue();
}