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