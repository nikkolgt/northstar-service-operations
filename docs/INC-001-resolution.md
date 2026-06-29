# INC-001 Resolution Note

## Summary

Northstar Service Operations experienced an integration issue when submitting customer-support cases with an Urgent priority.

The support case was created in the application, but the downstream Operations system rejected it because the priority value sent by the integration was invalid.

The investigation found a mismatch between the priority translation function and the list of values accepted by Operations. The translation function converted urgent into 'URGENT', while the downstream system expected 'CRITICAL'.

## Steps to reproduce

1. Open the Northstar Service Operations application.
2. Enter the customer name and issue description.
3. Select Urgent as the priority.
4. Submit the case.
5. Review the created-cases list and application terminal.

## Evidence collected

- API response: The support case was created, but its integration status was marked as FAILED.
- Terminal log: [integration] Case 1002 failed: Operations rejected priority value: URGENT
- Comparison with a working case: [integration] Case 1001 accepted as OPS-1001
- High-priority cases were successfully accepted by the Operations system.

## Root cause

The priority translation function and the downstream accepted-priority list used different values for the same business priority.

The downstream Operations system accepted:

CRITICAL

However, translatePriorityForOperations() translated the application's urgent value into:

URGENT

Because URGENT was not included in the accepted Operations values, the integration rejected the case.

## Change implemented

The priority mapping in src/services/integrationService.js was changed from:

urgent: "URGENT",

to:

urgent: "CRITICAL",

The downstream accepted-priority list was not modified because the defect was located in the application's translation logic.

## Verification

| Scenario | Expected result | Actual result | Pass/Fail |
|---|---|---|---|
| Low priority case | Accepted by Operations | Case accepted and Operations reference created | Pass |
| High priority case | Accepted by Operations | Case accepted and Operations reference created | Pass |
| Urgent priority case | Accepted by Operations | Case accepted after being translated to CRITICAL | Pass |
| Missing customer name through API | Rejected by API | HTTP 400 returned with required-fields error | Pass |

## Possible follow-up improvement

Add automated tests covering every supported priority mapping so that a mismatch is detected before deployment.

The application should also clearly inform the agent when downstream integration fails. Currently, it reports that the support case was created even when the Operations submission was unsuccessful.