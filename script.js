//your JS code here. If required.
const toasts = document.getElementById("toasts");
const addButton = document.getElementById("add-button");
const clearButton = document.getElementById("clear-button");
const messageInput = document.getElementById("message-content");
const durationInput = document.getElementById("duration");
const cancelableInput = document.getElementById("cancelable");
const successInput = document.getElementById("success");

addButton.addEventListener("click", () => {
  const isSuccess = successInput.checked;

  // message
  let message = messageInput.value.trim();
  if (message === "") message = isSuccess ? "Success!" : "Error.";

  // duration
  let duration = parseInt(durationInput.value, 10);
  if (isNaN(duration) || duration < 500) duration = 500;

  // build toast
  const toast = document.createElement("div");
  toast.classList.add("toast", isSuccess ? "success-toast" : "error-toast");

  const p = document.createElement("p");
  p.classList.add("message");
  p.textContent = message;
  toast.appendChild(p);

  // cancel button
  if (cancelableInput.checked) {
    const btn = document.createElement("button");
    btn.classList.add("cancel-button");
    btn.textContent = "X";
    btn.addEventListener("click", () => toast.remove());
    toast.appendChild(btn);
  }

  toasts.prepend(toast);

  // auto remove
  setTimeout(() => toast.remove(), duration);
});

clearButton.addEventListener("click", () => {
  toasts.innerHTML = "";
});