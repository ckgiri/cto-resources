# Incident review

Fill this in within five working days. Meet for 45 minutes at most, with the timeline already written.

**Say this at the start:** "We want to know how the system let this happen. We are not looking for a person to blame." Write roles instead of names.

---

# [What customers noticed] on [date]

**Written by:** &nbsp; **Severity:** &nbsp; **Status:** open / closed

**In three sentences:** what happened, who noticed, how it ended.

### Effect

| Question | Answer |
|---|---|
| How long did customers feel it? | |
| How many customers? | |
| Was data lost or seen by the wrong people? | |
| What did it cost, roughly? | |
| Who told us first: an alert, a colleague or a customer? | |

If personal data was involved, call your lawyer now. Some laws give you only a few days to report it.

### Timeline

| Time | Event | What we believed then |
|---|---|---|
| | Problem starts | |
| | We notice | |
| | We find the cause | |
| | Customers are fine again | |

The third column matters most. It shows why a wrong step looked right.

### Causes

There are usually several. Answer each one.

- What changed just before?
- Which check should have stopped it, and why did it not?
- What made it slow to notice?
- What made it slow to repair?
- Has something like this happened before? What did we do then?

### What helped

What should we keep, because it made this shorter or smaller?

### Actions

Three at most. Each one changes a system or a process. "Be more careful" does not count.

| Action | Owner | Due | Done |
|---|---|---|---|
| | | | |

---

## Example (made up)

**Invoices were sent twice on 3 March**

A job that sends invoices ran twice, and 212 customers got the same invoice two times. A customer told us after 40 minutes. We stopped the job and wrote to everyone the same day.

| Time | Event | What we believed then |
|---|---|---|
| 08:00 | The job starts, and is slow | Nothing, nobody was looking |
| 08:20 | It passes the time limit, so the scheduler starts it again | |
| 08:40 | A customer writes to support | "Probably one customer with two accounts" |
| 09:05 | Tenth message. We stop the job | "The job ran twice" |

| Action | Owner | Due | Done |
|---|---|---|---|
| The job refuses to send an invoice number that was already sent | Billing lead | 10 March | Yes |
| Alert when the job takes more than 10 minutes | Engineer on call | 7 March | Yes |

## After one month

Open this page again. If an action is still open, do it this week, or write down why it is no longer needed.

**Read more:** [Incidents and reliability](../README.md#incidents-and-reliability)
