const form = document.querySelector("#case-form");
const result = document.querySelector("#result");
const casesContainer = document.querySelector("#cases");
const refreshButton = document.querySelector("#refresh");

async function loadCases() {
  const response = await fetch("/api/cases");
  const cases = await response.json();
  if (cases.length === 0) {
    casesContainer.innerHTML = "<p>No cases created yet.</p>";
    return;
  }
  casesContainer.innerHTML = cases.map((supportCase) => `
    <article class="case-card">
      <div><strong>Case ${supportCase.id}</strong><span class="status ${supportCase.integrationStatus.toLowerCase()}">${supportCase.integrationStatus}</span></div>
      <p><strong>Customer:</strong> ${supportCase.customerName}</p>
      <p><strong>Priority:</strong> ${supportCase.priority}</p>
      <p>${supportCase.issue}</p>
      ${supportCase.integrationError ? `<p class="error-detail">${supportCase.integrationError}</p>` : ""}
    </article>`).join("");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  result.textContent = "Creating case...";
  const payload = { customerName: form.customerName.value, issue: form.issue.value, priority: form.priority.value };
  const response = await fetch("/api/cases", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
  const body = await response.json();
  if (!response.ok) { result.textContent = body.error || "Case creation failed."; return; }
  result.textContent = `${body.message}. Case ID: ${body.caseId}`;
  form.reset();
  await loadCases();
});

refreshButton.addEventListener("click", loadCases);
loadCases();
