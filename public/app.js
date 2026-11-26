const form = document.querySelector("form");
const result = document.querySelector("#result");
const button = form.querySelector("button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = new URLSearchParams(new FormData(form));
  button.disabled = true;
  result.textContent = "Asking the server…";

  try {
    const response = await fetch("/api/idea?" + query);
    if (!response.ok) throw new Error("Request failed");
    const { idea } = await response.json();
    result.textContent = idea;
  } catch {
    result.textContent = "Could not load an idea. Try again.";
  } finally {
    button.disabled = false;
  }
});
