# Phase 4 Release Gate

**Status:** `WAITING FOR PRODUCTION RELEASE`  
**Current Day 0 state:** `NOT STARTED`  
**Production release state:** `UNVERIFIED`

## 1. Day 0 definition

Day 0 is the first date on which production is independently verified to contain the accepted Diesel V2 content. It is not the local implementation date, the owner-acceptance date, or the date this template was created.

## 2. Mandatory gates

| Gate | Pass condition | Current evidence | Status |
|---|---|---|---|
| Owner acceptance | Phase 3 owner acceptance is formally recorded | Acceptance record supplied in owner chat; no dedicated acceptance file found in the repository | PARTIAL |
| Owner release approval | Separate production-release approval exists | No release authorization found | BLOCKED |
| Git commit | Separate commit authorization exists and commit contains Diesel V2 | Diesel remains an unstaged local modification; HEAD unchanged | BLOCKED |
| Git push | Separate push authorization exists and remote contains the release commit | Local and remote `main` both remain `e14d8a7ca31c843097f0cdcd6622cb8695b059e3` | BLOCKED |
| PR / merge | Required repository workflow is complete | No evidence available | UNVERIFIED |
| Production deploy | Separate deploy authorization exists and deployment completed | No reliable deployment record available | BLOCKED |
| Production verification | Live Diesel page shows all five accepted changes | Cannot verify until release | NOT STARTED |
| Diesel traceability | Production source can be traced to accepted SHA-256 | Local controlled SHA-256 is verified; production traceability is not | PARTIAL |
| Engineering protection | SG/API values and frozen assets remain unchanged | Local protected-asset check is 13/13 MATCH | PASS — LOCAL ONLY |

## 3. Release result

```text
PHASE_4_DAY_0 = BLOCKED
PRODUCTION_RELEASE = UNVERIFIED
DAY_0 = NOT STARTED
```

Do not start Day 7, Day 14, or Day 28 monitoring until every mandatory gate has passed.

## 4. Release verification record

Complete only after production release:

| Field | Required value |
|---|---|
| Release approval source | |
| Commit SHA | |
| Push verification | |
| Deployment ID / record | |
| Deploy time (UTC) | |
| Deploy time (Asia/Shanghai) | |
| Production Diesel URL | |
| Production verification time | |
| D-LINK-01 visible | YES / NO |
| D-LINK-02 visible | YES / NO |
| D-LINK-03 visible | YES / NO |
| D-TEXT-01 visible | YES / NO |
| D-TEXT-02 visible | YES / NO |
| SG/API strings unchanged | YES / NO |
| Verification evidence path or URL | |
| Verified by | |

## 5. Stop conditions

Stop and escalate if:

- Production differs from the accepted five-change scope.
- SG/API values changed.
- A Tank Weight or another frozen asset changed.
- The production source cannot be traced to Diesel V2.
- Any mandatory release gate is missing or contradictory.