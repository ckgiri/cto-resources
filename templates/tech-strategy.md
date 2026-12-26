# One-page tech strategy

A strategy helps people make a decision when you are not in the room. If it does not rule anything out, it is a wish list.

## Before you write

- Read the business plan, or ask the CEO for the two goals that matter most this year.
- Collect the last five decisions the team argued about. The strategy should settle most of them.
- Write the first version alone in an hour, then let three people attack it: an engineer, a product person and someone from finance.

---

# Technology strategy: [company], [year]

**Owner:** &nbsp; **Agreed with:** &nbsp; **Review date:**

### Where the business is going

Two goals, in the words the CEO uses.

1.
2.

### What stands in the way

The three technical facts that make those goals hard. Use numbers where you have them.

1.
2.
3.

### What we will do

| Choice | Because | What we give up | Owner |
|---|---|---|---|
| | | | |
| | | | |
| | | | |

### Our rules

Three to five sentences that settle everyday arguments. "We use X unless Y" is a good form.

-
-
-

### What we will not do this year

-
-

### How we will know

| Sign | Today | In 12 months |
|---|---|---|
| | | |

---

## Example (made up)

A company with 25 engineers sells booking software to hotels.

**Goals:** win hotel chains, and enter two new countries.

**In the way:** chains ask for single sign-on and we have none. Prices are stored in one currency. A release needs a Saturday.

| Choice | Because | What we give up | Owner |
|---|---|---|---|
| Buy single sign-on | Every chain asks for it, and it does not make us special | About 2% of the technology budget | Platform lead |
| Rebuild prices for many currencies | No second country without it | New reports wait until autumn | Billing lead |
| Release on weekdays, without downtime | Chains do not accept closed Saturdays | One team for one quarter | CTO |

**Rules**

- We use PostgreSQL unless a test with our own data shows that it cannot do the job.
- We buy what hotels never see, and build what they choose us for.
- A new language or database needs a written decision and a second person who can run it.

**Not this year:** a mobile app for hotel staff, and moving to another cloud provider.

## Test it

Take a real question from last week and give this page to an engineer who was not involved. If they reach the answer you would give, it works. If not, the rules are too vague.

## What usually goes wrong

- It says "scalable, secure and modern". Nobody would choose the opposite, so it decides nothing.
- It lists technologies and does not mention a customer.
- It is written once and never opened again. Read it aloud at the start of each quarter's planning.

**Read more:** [Strategy and roadmap](../README.md#strategy-and-roadmap)
