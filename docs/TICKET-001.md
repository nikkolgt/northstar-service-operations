# INC-001: Urgent customer cases fail to reach Operations

**Reported by:** Customer Service Team  
**Priority:** High  
**Environment:** Local training environment  
**Status:** Open

## Business impact

Customer-service agents can create cases in the support application. However, cases marked **Urgent** do not appear successfully in the downstream Operations system.

The application still tells the agent that the case was created, so the failure is easy to miss. Other priority values appear to work normally.

## Your assignment

1. Start the application.
2. Reproduce the issue through the web interface.
3. Reproduce or inspect the behaviour through Postman.
4. Compare an Urgent case with at least one working priority.
5. Review the application response and terminal logs.
6. Locate the most relevant code.
7. Write down your suspected root cause before changing anything.
8. Implement the smallest reasonable correction.
9. Retest both the failed scenario and a previously working scenario.
10. Record your findings in `docs/INC-001-resolution.md`.

## Acceptance criteria

- Urgent cases are accepted by the downstream Operations system.
- Existing Low, Medium, and High priorities continue to work.
- The API still rejects missing required fields.
- Your resolution note explains how you reproduced the issue, the evidence collected, the root cause, the change made, and how you verified it.

## Restrictions

- Do not redesign the whole application.
- Do not remove downstream validation.
- Do not change the accepted priority list merely to make the error disappear.
- Make the smallest defensible fix.
