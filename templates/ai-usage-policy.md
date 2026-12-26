# AI usage policy

A one-page policy that people will read. Change the parts in [brackets], show it to your team before you publish it, and ask your lawyer if you handle health, payment or other sensitive data.

---

# How we use AI at [company]

**Owner:** [name] &nbsp; **Version:** [date] &nbsp; **Next review:** [date, 3 months later]

### In short

Use AI tools. You are responsible for what you ship, whoever or whatever wrote it. If you are unsure, ask in [channel]. Asking is never a problem.

### Tools

| Tool | Allowed for | Account |
|---|---|---|
| [tool] | [code, text, meetings] | Company account only |

To add a tool, ask [name]. You get an answer within [5] working days.

### What you may put in

| Data | Approved tools | Other tools |
|---|---|---|
| Public information | Yes | Yes |
| Our code and internal documents | Yes | No |
| Customer or personal data | Only [tool], for [purpose] | No |
| Passwords, keys, tokens | Never | Never |

### Code

- You can explain every line in your pull request.
- AI-written code gets the same review and the same tests as any other code. An AI review does not replace the human one.
- Check that a suggested package exists, is maintained and has a license we accept.
- Changes to login, payments, permissions and data deletion need a review by [role].

### Agents

An agent is a tool that acts by itself: it runs commands, changes files or sends messages.

- It gets its own account, with the least access that works.
- It has no access to production, unless [role] approved it in writing.
- A person approves anything that cannot be undone: deleting, paying, publishing, sending to customers.
- Do not give one agent private data, content from strangers and a way to send data out. Remove one of the three.

### People

- We do not measure people by how much AI they use, or by lines of code.
- AI does not decide alone about hiring, pay or dismissal.
- We tell customers when they are talking to an AI.

### Cost

Budget: [amount] per person per month. [Name] checks it monthly.

### If something goes wrong

You pasted a secret or customer data into the wrong tool, or an agent did something strange: tell [channel] at once. Change the secret first. Nobody gets in trouble for reporting quickly.

---

## Check it after three months

- What did people ask about most? Make that part clearer.
- Which rule does nobody follow? Fix the rule, or find out why.
- What do we ship faster? What do we repair more often? Look at both.
- Is the cost worth it? Ask the team as well as the invoice.

## Example of a rule that changed (made up)

The first version said "do not use AI for database changes". People did it anyway and did not mention it. The new version says "write in the pull request that AI helped, and test the change on a copy of the data". Now the reviewers know where to look.

**Read more:** [Leading a team that uses AI](../README.md#leading-a-team-that-uses-ai)
