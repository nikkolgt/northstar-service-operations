const path = require("path");
const express = require("express");
const { sendCaseToOperations } = require("./services/integrationService");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const cases = [];
let nextCaseId = 1001;

app.get("/api/health", (_request, response) => {
  response.json({ status: "UP", service: "northstar-service-operations" });
});

app.get("/api/cases", (_request, response) => response.json(cases));

app.post("/api/cases", (request, response) => {
  const { customerName, issue, priority } = request.body;
  if (!customerName || !issue || !priority) {
    return response.status(400).json({ error: "customerName, issue, and priority are required" });
  }

  const supportCase = {
    id: nextCaseId++, customerName, issue, priority,
    createdAt: new Date().toISOString(), integrationStatus: "PENDING",
  };
  cases.push(supportCase);

  try {
    const operationsResult = sendCaseToOperations(supportCase);
    supportCase.integrationStatus = operationsResult.status;
    supportCase.operationsReference = operationsResult.operationsReference;
    console.log(`[integration] Case ${supportCase.id} accepted as ${operationsResult.operationsReference}`);
  } catch (error) {
    supportCase.integrationStatus = "FAILED";
    supportCase.integrationError = error.message;
    console.error(`[integration] Case ${supportCase.id} failed: ${error.message}`);
  }

  return response.status(201).json({ message: "Support case created", caseId: supportCase.id });
});

app.listen(PORT, () => {
  console.log(`Northstar Service Operations is running on http://localhost:${PORT}`);
  console.log("Keep this terminal open to view integration logs.");
});
