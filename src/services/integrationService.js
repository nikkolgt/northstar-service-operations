const ACCEPTED_OPERATIONS_PRIORITIES = new Set(["LOW", "MEDIUM", "HIGH", "CRITICAL"]);

function translatePriorityForOperations(priority) {
  const translations = {
    low: "LOW",
    medium: "MEDIUM",
    high: "HIGH",
    urgent: "CRITICAL",
  };
  return translations[String(priority).toLowerCase()];
}

function sendCaseToOperations(supportCase) {
  const operationsPriority = translatePriorityForOperations(supportCase.priority);
  if (!ACCEPTED_OPERATIONS_PRIORITIES.has(operationsPriority)) {
    const error = new Error(`Operations rejected priority value: ${operationsPriority}`);
    error.code = "INVALID_OPERATIONS_PRIORITY";
    throw error;
  }
  return {
    operationsReference: `OPS-${supportCase.id}`,
    status: "ACCEPTED",
    priority: operationsPriority,
  };
}

module.exports = { sendCaseToOperations };
