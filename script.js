const countSpan = document.getElementById("count");
const incrementBtn = document.getElementById("incrementBtn");
const decrementBtn = document.getElementById("decrementBtn");
const clearBtn = document.getElementById("clearBtn");
const messageDiv = document.getElementById("message");

let count = 0;

function updateUI() {
  countSpan.textContent = count;
  clearBtn.style.display = count === 0 ? "none" : "inline-block";
}

incrementBtn.addEventListener("click", () => {
  count++;
  messageDiv.textContent = "";
  messageDiv.className = "success";
  messageDiv.textContent = "Count incremented!";
  updateUI();
});

decrementBtn.addEventListener("click", () => {
  if (count === 0) {
    messageDiv.textContent = "Count is already 0!";
    messageDiv.className = "error";
    return;
  }
  count--;
  messageDiv.textContent = "Count decremented!";
  messageDiv.className = "success";
  updateUI();
});

clearBtn.addEventListener("click", () => {
  count = 0;
  messageDiv.textContent = "Count reset to 0!";
  messageDiv.className = "success";
  updateUI();
});

updateUI();
