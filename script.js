async function fetchQuote() {
  try {
    const response = await fetch("https://api.quotable.io/random");
    const data = await response.json();

    document.getElementById("quote").innerText =
      `"${data.content}" — ${data.author}`;
  } catch (error) {
    document.getElementById("quote").innerText =
      "Stay strong. Hope is stronger than fear.";
  }
}

// Load quote on page load
fetchQuote();

// Refresh quote on button click
document
  .getElementById("refreshQuote")
  .addEventListener("click", fetchQuote);
