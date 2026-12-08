const tierInputs = document.querySelectorAll('input[name="tier"]');
const annualCostMessage = document.getElementById("annual-cost-message");

function updateAnnualCost() {
  const selectedTier = document.querySelector(
    'input[name="tier"]:checked'
  );
if (!selectedTier) {
    annualCostMessage.textContent = "Please select a membership tier.";
    return;
  }
const monthlyCost = Number(selectedTier.dataset.monthlyCost);
const annualCost = monthlyCost * 12;

  annualCostMessage.textContent =
    `Annual membership cost: $${annualCost} per year`;
}
tierInputs.forEach(function (radio) {
  radio.addEventListener("change", updateAnnualCost);
});
updateAnnualCost(); 


const passwordInput = document.getElementById("password");

const passwordToggleLabel = document.createElement("label");
const showPasswordCheckbox = document.createElement("input");

showPasswordCheckbox.type = "checkbox";
showPasswordCheckbox.id = "show-password-checkbox";

passwordToggleLabel.htmlFor = "show-password-checkbox";
passwordToggleLabel.append(
  showPasswordCheckbox,
  document.createTextNode(" Show password")
);

passwordInput.insertAdjacentElement("afterend", passwordToggleLabel);

showPasswordCheckbox.addEventListener("change", function () {
  passwordInput.type = showPasswordCheckbox.checked
    ? "text"
    : "password";
});


const commentsInput = document.getElementById("comments");
const charCounter = document.createElement("output");

charCounter.id = "char-counter";
charCounter.className = "hint";
charCounter.setAttribute("for", "comments");
charCounter.setAttribute("aria-live", "polite");

commentsInput.insertAdjacentElement("afterend", charCounter);
commentsInput.setAttribute(
  "aria-describedby",
  "bio-help char-counter"
);

function updateCharacterCount() {
  const count = commentsInput.value.length;

  charCounter.textContent =
    `${count} ${count === 1 ? "character" : "characters"}`;
}

commentsInput.addEventListener("input", updateCharacterCount);

updateCharacterCount();