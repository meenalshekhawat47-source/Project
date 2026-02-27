document.getElementById("dsSelect").addEventListener("change", fetchContent);

async function fetchContent() {
  const ds = document.getElementById("dsSelect").value;

  const response = await fetch(`/api/studyvault/${ds}`);
  const data = await response.text();

  document.getElementById("contentArea").innerHTML = data;
}

document.getElementById("search").addEventListener("input", function() {
  const filter = this.value.toLowerCase();
  const content = document.getElementById("contentArea");
  content.innerHTML = content.innerHTML.replace(
    new RegExp(filter, "gi"),
    match => `<mark>${match}</mark>`
  );
});