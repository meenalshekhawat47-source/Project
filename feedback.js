async function submitFeedback() {
  const message = document.getElementById("feedbackText").value;

  if (!message) return alert("Enter feedback");

  const response = await fetch("/api/feedback", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({message})
  });

  if (response.ok) {
    alert("Feedback submitted");
    document.getElementById("feedbackText").value = "";
  }
}