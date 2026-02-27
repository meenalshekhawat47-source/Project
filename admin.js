async function updateContent() {
  const content = document.getElementById("studyContent").value;

  await fetch("/api/admin/studyvault", {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({content})
  });

  alert("Updated");
}