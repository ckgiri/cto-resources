# Cloud cost review

One hour a month, with one engineer from each team and someone from finance. The aim is to understand the bill. Saving follows from that.

## Before the meeting

One person fills in the first two tables. Include AI services, monitoring and data tools, because they often have a separate invoice.

---

# Cloud costs: [month]

**Total:** &nbsp; **Last month:** &nbsp; **Budget:** &nbsp; **Expected for the year:**

### Is the bill growing faster than the business?

| | 3 months ago | Last month | This month |
|---|---|---|---|
| Total cost | | | |
| Customers, orders or another number that matters | | | |
| **Cost for each** | | | |

A growing total is fine if the last line falls or stays the same.

### Where the money goes

| Service or team | This month | Change | Why it changed | Owner |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| Nobody knows | | | | |

Make the last line smaller each month. Cost without an owner does not go down.

### Look here first

Go from the top. The first group carries little risk.

**Remove**

- [ ] Servers, disks and IP addresses that nothing uses
- [ ] Old backups, snapshots and logs beyond the time we must keep them
- [ ] Test systems that run at night and on weekends

**Make smaller**

- [ ] Servers and databases that are mostly idle, measured over at least two weeks
- [ ] Log and metric volume that nobody searches
- [ ] AI calls that could use a smaller model, a shorter prompt or a cached answer

**Pay less for the same**

- [ ] Discounts for a one-year commitment, only for what will surely stay
- [ ] Traffic between regions or out to the internet
- [ ] A talk with the provider before the contract renews

Commit last. If you commit first, you pay for a year for things you were about to delete.

### Actions

Three at most.

| Action | Saves each month | Hours of work | Risk | Owner | Due |
|---|---|---|---|---|---|
| | | | | | |

Skip an action if the work costs more than it saves in a year.

### Alarms

- [ ] An alert when a day costs [30]% more than usual, sent to a channel that people read
- [ ] A spending limit on AI services and on test accounts
- [ ] Each team sees its own cost without asking

---

## Example (made up)

| | 3 months ago | Last month | This month |
|---|---|---|---|
| Total cost | $18,000 | $21,000 | $24,000 |
| Orders | 60,000 | 70,000 | 75,000 |
| **Cost for each** | $0.30 | $0.30 | $0.32 |

The total grew every month, and that was fine until now. This month the cost for each order went up too, so something changed.

The reason was debug logs, switched on during an incident and never switched off. They cost $2,100 a month.

| Action | Saves each month | Hours of work | Risk | Owner | Due |
|---|---|---|---|---|---|
| Switch off debug logs, and make them stop by themselves after 24 hours | $2,100 | 3 | Low | Platform lead | Friday |
| Stop test systems from 20:00 to 07:00 | $900 | 6 | Low | Shop team lead | 15th |

Without the logs, the cost for each order is back at about $0.29.

## What usually goes wrong

- A big clean-up once a year. The cost is back six months later, because nobody watched it.
- Engineers hear about cost only when it is too high. Show the numbers in good months too.
- Two weeks of work to save $40 a month.

**Read more:** [Cloud cost and vendors](../README.md#cloud-cost-and-vendors)
