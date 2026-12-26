# CTO Resources

**Curated resources for Chief Technology Officers (CTOs): the best articles, books and templates on strategy, hiring, AI, architecture, security, cloud costs and due diligence.**

Every section has seven links or fewer. Each link says why it is worth reading. The ⭐ marks the one to read first. You can also [search and filter the list on the website](https://ckgiri.github.io/cto-resources/).

## What is happening today?

- Production is down, or was last night: [Incidents and reliability](#incidents-and-reliability), then the [Incident review](templates/incident-review.md) template
- I just became CTO: [First 90 days](#first-90-days), then the [90-day CTO plan](templates/90-day-cto-plan.md) template
- The board wants an engineering update: [Money, the board and the CEO](#money-the-board-and-the-ceo), then the [Board update](templates/board-update.md) template
- An investor or buyer will look at our tech: [Due diligence and fundraising](#due-diligence-and-fundraising), then the [Tech due diligence checklist](templates/tech-due-diligence-checklist.md) template
- Everyone uses AI tools and there are no rules: [Leading a team that uses AI](#leading-a-team-that-uses-ai), then the [AI usage policy](templates/ai-usage-policy.md) template
- The cloud bill keeps growing: [Cloud cost and vendors](#cloud-cost-and-vendors), then the [Cloud cost review](templates/cloud-cost-review.md) template
- We have to choose between building and buying: [Tech debt and build vs buy](#tech-debt-and-build-vs-buy), then the [Vendor scorecard](templates/vendor-scorecard.md) template
- A customer asks for SOC 2: [Security and compliance](#security-and-compliance), then the [Tech due diligence checklist](templates/tech-due-diligence-checklist.md) template
- We have to let people go: [Layoffs and hard news](#layoffs-and-hard-news), then the [Layoff plan](templates/layoff-plan.md) template
- The team wants to rewrite everything: [Tech debt and build vs buy](#tech-debt-and-build-vs-buy)
- The CEO says engineering is too slow: [Delivery and metrics](#delivery-and-metrics), then the [Board update](templates/board-update.md) template
- We cannot find or keep good people: [Hiring](#hiring), then the [Hiring scorecard](templates/hiring-scorecard.md) template
- Nobody knows what the tech team will do next, or why: [Strategy and roadmap](#strategy-and-roadmap), then the [One-page tech strategy](templates/tech-strategy.md) template
- I am a developer and want to become a CTO: [Career growth, developer to CTO](#career-growth-developer-to-cto)

## Templates

Copy them, change them, and delete what you do not need. Each has a short made-up example.

- [90-day CTO plan](templates/90-day-cto-plan.md): you start as a CTO, or a new CTO reports to you
- [One-page tech strategy](templates/tech-strategy.md): people keep asking what you will do next, and why
- [Board update](templates/board-update.md): you have one page to tell the board how technology is doing
- [Tech due diligence checklist](templates/tech-due-diligence-checklist.md): you want to find the problems before an investor does
- [Vendor scorecard](templates/vendor-scorecard.md): you are about to sign or renew a contract
- [Cloud cost review](templates/cloud-cost-review.md): you want to understand the bill every month
- [Hiring scorecard](templates/hiring-scorecard.md): you are about to write a job ad
- [AI usage policy](templates/ai-usage-policy.md): your team uses AI tools and nobody has written the rules
- [Incident review](templates/incident-review.md): something broke and you want to learn from it
- [Layoff plan](templates/layoff-plan.md): you may have to end jobs, and want to do it with respect

Links are free unless they say otherwise. Years are missing when the page does not give one, and reading times are estimates.

<!-- LINKS:START (made by npm run build, edit data/resources.yml instead) -->

## All topics

- [The CTO role](#the-cto-role): What the job is, and how it changes as the company grows.
- [First 90 days](#first-90-days): Learn how things work before you change them.
- [Strategy and roadmap](#strategy-and-roadmap): Decide what the tech team will do, and write it down so people can use it.
- [Leading a team that uses AI](#leading-a-team-that-uses-ai): Rules, cost, risk and honest measurement for AI tools and agents.
- [Hiring](#hiring): Find people, test what matters, and stop losing good candidates.
- [People and teams](#people-and-teams): One-to-ones, feedback, team size and meetings.
- [Layoffs and hard news](#layoffs-and-hard-news): How to do the worst part of the job with care. Get local legal advice first.
- [Career growth, developer to CTO](#career-growth-developer-to-cto): The steps on the way up, and the good reasons to stop or step back.
- [Delivery and metrics](#delivery-and-metrics): Ship more often, and measure without fooling yourself.
- [Architecture and decisions](#architecture-and-decisions): Choose a structure your team can carry, and record why you chose it.
- [Tech debt and build vs buy](#tech-debt-and-build-vs-buy): What to fix, what to replace, what to buy.
- [Incidents and reliability](#incidents-and-reliability): What to do during an outage, and how to learn from it.
- [Security and compliance](#security-and-compliance): The basics, SOC 2, privacy, and what your board should ask.
- [Cloud cost and vendors](#cloud-cost-and-vendors): Understand the bill, then negotiate it.
- [Money, the board and the CEO](#money-the-board-and-the-ceo): Explain technology to people who think in money and risk.
- [Due diligence and fundraising](#due-diligence-and-fundraising): What investors and buyers check, so you can check it first.
- [Books](#books): Seven books, some of them free.
- [Communities and newsletters](#communities-and-newsletters): People who have the same problems as you.

## The CTO role

What the job is, and how it changes as the company grows.

- ⭐ [The Different CTO Roles](https://www.allthingsdistributed.com/2007/07/the_different_cto_roles.html) by Werner Vogels (2007, 4 min): "CTO" is several different jobs. Find out which one your company needs before you accept it.
- [#define CTO](https://blog.gregbrockman.com/figuring-out-the-cto-role-at-stripe) by Greg Brockman (2014, 12 min): Stripe's first CTO asks other CTOs what they do, then works out his own version of the role.
- [VP Engineering vs CTO](https://avc.com/2011/10/vp-engineering-vs-cto/) by Fred Wilson (2011): An investor's short explanation of why these are two jobs that need two kinds of people.
- [Evolution of my role as a founder CTO](https://miguelcarranza.es/cto) by Miguel Carranza (2021, 11 min): How the work of RevenueCat's founding CTO changed over the first three years.
- [Give Away Your Legos](https://review.firstround.com/give-away-your-legos-and-other-commandments-for-scaling-startups/) by Molly Graham, First Round Review (2015, 18 min): In a growing company you must keep handing over work you love. Expect it to feel bad.
- [The reality of being a CTO](https://leaddev.com/leadership/the-reality-of-being-a-cto) by James Stanier, LeadDev (2026, 10 min, account after a few articles): Your team is now the CEO, finance and sales. The technology is the part you answer for.

## First 90 days

Learn how things work before you change them.

- ⭐ [Your first 90 days as CTO or VP Engineering](https://lethain.com/first-ninety-days-cto-vpe/) by Will Larson (2020, 19 min): The most complete checklist on this subject. Pick from it, because nobody can do all of it.
- [How to spend your first 30 days in a new senior-level role](https://larahogan.me/blog/first-30-days-new-role/) by Lara Hogan (2023, 8 min): Use the first month to learn and to build relationships.
- [A Career Cold Start Algorithm](https://boz.com/articles/career-cold-start) by Andrew Bosworth (2018, 3 min): A 30-minute meeting script: what should I know, what is hard now, who else should I meet?
- [Surviving the Organisational Side Quest](https://www.noidea.dog/blog/surviving-the-organisational-side-quest) by Tanya Reilly (2020, 4 min): Why projects get stuck for reasons nobody tells you, and how to go and find out.
- [Questions for our first 1:1](https://larahogan.me/blog/first-one-on-one-questions/) by Lara Hogan (2016, 3 min): A ready list of questions for your first meeting with each person who reports to you.
- [Chesterton's Fence](https://fs.blog/chestertons-fence/) by Farnam Street (2022, 6 min): Before you remove something, find out why somebody put it there.
- [Things You Should Never Do, Part I](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/) by Joel Spolsky (2000, 6 min): The classic case against rewriting from scratch: old code holds years of bug fixes.

## Strategy and roadmap

Decide what the tech team will do, and write it down so people can use it.

- ⭐ [Good engineering strategy is boring](https://lethain.com/good-engineering-strategy-is-boring/) by Will Larson (2020, 10 min): Write five design documents, then pull the strategy out of what they have in common.
- [Run less software](https://www.intercom.com/blog/run-less-software) by Rich Archbold, Intercom (2018, 15 min): One company's strategy in three rules: standard technology, outsource the ordinary, build only what gives an edge.
- [Crafting Engineering Strategy](https://craftingengstrategy.com/) by Will Larson (2025, price on site): A full book on the subject, for when one article is not enough.
- [Choose Boring Technology](https://mcfunley.com/choose-boring-technology) by Dan McKinley (2015, 8 min): You can afford only a few new technologies at a time. Spend them where they matter.
- [The Alternative to Roadmaps](https://www.svpg.com/the-alternative-to-roadmaps/) by Marty Cagan (2015, 6 min): Give teams problems to solve and results to reach, instead of a list of features.
- [Products Over Projects](https://martinfowler.com/articles/products-over-projects.html) by Sriram Narayan (2018, 30 min): Fund stable teams that stay with a product, instead of temporary project teams.
- [Technology Radar](https://www.thoughtworks.com/radar) by Thoughtworks (2026): One consultancy's view on what to adopt, try or avoid. Read it as an opinion.

## Leading a team that uses AI

Rules, cost, risk and honest measurement for AI tools and agents.

- ⭐ [Clear and communicated AI stance](https://dora.dev/capabilities/clear-and-communicated-ai-stance/) by DORA (2026, 4 min): Unclear rules make some developers too careful and others careless. Start by writing yours down.
- [State of AI-assisted Software Development](https://dora.dev/research/2025/dora-report/) by DORA (2025): AI amplifies what is already there. Strong teams gain, and weak processes get weaker.
- [Changing our developer productivity experiment](https://metr.org/blog/2026-02-24-uplift-update/) by METR (2026, 8 min): Its 2025 trial found developers 19% slower with AI. This update explains why newer results are hard to trust.
- [How tech companies measure the impact of AI](https://newsletter.pragmaticengineer.com/p/how-tech-companies-measure-the-impact-of-ai) by Gergely Orosz and Laura Tacho (2025, 30 min): Real metrics that companies use to decide if AI tools are worth the money.
- [The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) by Simon Willison (2025, 7 min): Private data, untrusted content and a way to send data out: an agent with all three can leak your data.
- [Top 10 for Agentic Applications](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) by OWASP (2025): The main security risks of agents that plan and act on their own.
- [AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) by European Commission (11 min): The official overview of the EU rules, by risk level. Check it if you have users in the EU.

## Hiring

Find people, test what matters, and stop losing good candidates.

- ⭐ [The Hiring Post](https://sockpuppet.org/blog/2015/03/06/the-hiring-post/) by Thomas Ptacek (2015, 15 min): Interviews predict little. Work samples, given the same way to everyone, tell you more.
- [The Guerrilla Guide to Interviewing](https://www.joelonsoftware.com/2006/10/25/the-guerrilla-guide-to-interviewing-version-30/) by Joel Spolsky (2006, 24 min): Look for people who are smart and get things done. If you are unsure, do not hire.
- [The Real 11 Reasons I Don't Hire You](https://charity.wtf/p/the-real-11-reasons-i-dont-hire-you) by Charity Majors (2019, 8 min): A "no" is often about what the team needs now, and says little about the candidate.
- [Hiring and the market for lemons](https://danluu.com/hiring-lemons/) by Dan Luu (2016, 19 min): Argues against the idea that good developers are never on the job market.
- [In Praise of "Normal" Engineers](https://charity.wtf/p/in-praise-of-normal-engineers) by Charity Majors (2025, 13 min): Teams own software, not individuals. Build a place where ordinary good engineers do great work.
- [Yes, You Can Use AI in Our Interviews](https://www.canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/) by Simon Newton, Canva (2025, 6 min): Canva expects candidates to use AI tools, and explains how the interviews had to change.
- [Guide to Technical Recruiting and Hiring](https://www.holloway.com/g/technical-recruiting-hiring/preview) by Holloway (2019, free preview, paid): A book-length reference for building a hiring process from nothing.

## People and teams

One-to-ones, feedback, team size and meetings.

- ⭐ [Staying on the path to high performing teams](https://lethain.com/durably-excellent-teams/) by Will Larson (2018, 6 min): Teams are in one of four states, from falling behind to innovating. Each needs different help.
- [Sizing engineering teams](https://lethain.com/sizing-engineering-teams/) by Will Larson (2018, 4 min): Clear starting numbers, such as 6 to 8 engineers for each manager.
- [1-1 meetings](https://handbook.gitlab.com/handbook/leadership/1-1/) by GitLab Handbook (21 min): How a company that writes everything down runs its one-to-ones.
- [Feedback Equation](https://larahogan.me/blog/feedback-equation/) by Lara Hogan (2018, 3 min): Observation, impact, then a question or request. Use it when you must say a hard thing.
- [Long live the engineering manager](https://leaddev.com/management/long-live-the-engineering-manager) by Liz de Moll, LeadDev (2026, 6 min, account after a few articles): AI removes status updates. Remove the manager too, and coordination lands on your engineers.
- [A Manager's Bill of Responsibilities (and Rights)](https://charity.wtf/p/a-managers-bill-of-responsibilities-and-rights) by Charity Majors (2019, 3 min): A one-page answer to "what does a manager owe the team?"
- [Maker's Schedule, Manager's Schedule](https://www.paulgraham.com/makersschedule.html) by Paul Graham (2009, 5 min): One meeting can cost a developer half a day. Plan your team's calendar with that in mind.

## Layoffs and hard news

How to do the worst part of the job with care. Get local legal advice first.

- ⭐ [The Right Way to Lay People Off](https://a16z.com/the-right-way-to-lay-people-off/) by Ben Horowitz (2010, 10 min): Advice from a CEO who went through three layoffs and kept the company alive.
- [A Message from Co-Founder and CEO Brian Chesky](https://news.airbnb.com/a-message-from-co-founder-and-ceo-brian-chesky) by Airbnb (2020, 8 min): The full layoff message: why, how people were chosen, and what those leaving receive.
- [CEO Patrick Collison's email to Stripe employees](https://stripe.com/gb/newsroom/news/ceo-patrick-collisons-email-to-stripe-employees) by Stripe (2022, 6 min): An example of leaders taking responsibility for over-hiring in plain words.
- [Making staff redundant](https://www.gov.uk/staff-redundant) by GOV.UK: The official UK rules. Other countries differ, so use it to see what kind of rules to look for.

## Career growth, developer to CTO

The steps on the way up, and the good reasons to stop or step back.

- ⭐ [The Engineer/Manager Pendulum](https://charity.wtf/p/the-engineer-manager-pendulum) by Charity Majors (2017, 6 min): Management is a change of job. You can go back to engineering, and it can make you better at both.
- [The Definition of a Tech Lead](https://www.patkua.com/blog/the-definition-of-a-tech-lead/) by Pat Kua (2020, 10 min): Helps you and your boss agree on what the first leadership step includes.
- [On Being a Senior Engineer](https://www.kitchensoap.com/2012/10/25/on-being-a-senior-engineer/) by John Allspaw (2012, 23 min): Describes seniority as maturity: how you take criticism, estimate and work with others.
- [Staff archetypes](https://staffeng.com/guides/staff-archetypes/) by Will Larson (2020, 8 min): Four ways to be very senior without managing people.
- [Being Glue](https://www.noidea.dog/glue) by Tanya Reilly (2019, 22 min): The work that holds a team together is often not rewarded. Know this before you take it all on.
- [Engineering Ladders](https://www.engineeringladders.com/) by Jorge Fusaro (5 min): A framework for levels and expectations that you can adapt to your company.
- [The Trident Model of Career Development](https://www.patkua.com/blog/the-trident-model-of-career-development/) by Pat Kua (2024, 5 min): Three career tracks instead of two, so leading through technology is not confused with managing people.

## Delivery and metrics

Ship more often, and measure without fooling yourself.

- ⭐ [DORA's software delivery performance metrics](https://dora.dev/guides/dora-metrics/) by DORA (2026, 6 min): What to measure about delivery, and the common ways these numbers get misused.
- [Agentic Code Review](https://www.oreilly.com/radar/agentic-code-review/) by Addy Osmani (2026, 25 min): Agents write code faster than people can read it, so review is the new slow step. How to adapt it.
- [Measuring developer productivity? A response to McKinsey](https://newsletter.pragmaticengineer.com/p/measuring-developer-productivity) by Gergely Orosz and Kent Beck (2023, 17 min): Read this before anyone asks you to score individual developers.
- [How Big Tech Runs Tech Projects](https://newsletter.pragmaticengineer.com/p/project-management-in-tech) by Gergely Orosz (2021, 23 min): Many large tech companies let each team choose how it works, and few of them insist on Scrum.
- [Shape Up](https://basecamp.com/shapeup) by Ryan Singer, Basecamp (2019): Fix the time and let the scope change. A whole planning method in one free book.
- [Google's code review guide](https://google.github.io/eng-practices/review/) by Google: Short rules for reviewers and authors that are easy to copy.
- [Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html) by Martin Fowler (2024, 62 min): Everyone merges at least daily. The long, updated explanation of what that requires.

## Architecture and decisions

Choose a structure your team can carry, and record why you chose it.

- ⭐ [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) by Martin Fowler (2015, 5 min): Most successful microservice systems he has seen began as a monolith.
- [Deconstructing the Monolith](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity) by Shopify (2019, 11 min): Shopify kept one codebase and drew strict lines inside it.
- [Goodbye Microservices](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices) by Twilio Segment (2018, 14 min): A small team could not keep up with more than 140 services, so it went back to one.
- [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) by Michael Nygard (2011, 6 min): The article that made decision records popular. One short file for each decision.
- [Design Docs at Google](https://www.industrialempathy.com/posts/design-docs-at-google/) by Malte Ubl (2020, 21 min): When a design document is worth writing, what goes in it, and when to skip it.
- [Questions for a new technology](https://kellanem.com/notes/new-tech) by Kellan Elliott-McCrea (2019, 2 min): What to ask when someone says "we should use this new technology".
- [The C4 model](https://c4model.com/) by Simon Brown: Four zoom levels for drawing a system, so that different readers get the right drawing.

## Tech debt and build vs buy

What to fix, what to replace, what to buy.

- ⭐ [Is High Quality Software Worth the Cost?](https://martinfowler.com/articles/is-quality-worth-cost.html) by Martin Fowler (2019, 13 min): Good internal quality makes new features cheaper, and sooner than people expect. Use it with your CEO.
- [Migrations: the sole scalable fix to tech debt](https://lethain.com/migrations/) by Will Larson (2018, 6 min): How to run a migration to the end. A half-finished one costs you twice.
- [Patterns of Legacy Displacement](https://martinfowler.com/articles/patterns-legacy-displacement/) by Ian Cartwright, Rob Horn and James Lewis (2024, 28 min): Replace an old system in parts, and change the habits that made it old.
- [Exit the haunted forest](https://increment.com/software-architecture/exit-the-haunted-forest/) by Increment (2020, 11 min): Signs that code is beyond repair, and how to replace it without a disaster.
- [Online migrations at scale](https://stripe.com/blog/online-migrations) by Stripe (2017, 8 min): Moving live data in four steps, starting with writing to both places.
- [AI is changing the build-versus-buy equation](https://www.cio.com/article/4250943/ai-is-changing-the-build-versus-buy-equation-are-cios-ready.html) by Nick Colisto, CIO (2026, 7 min): AI makes software cheaper to create, and it still costs money to own. Five questions to ask first.
- [Utility vs Strategic Dichotomy](https://martinfowler.com/bliki/UtilityVsStrategicDichotomy.html) by Martin Fowler (2010, 6 min): Build what makes you different from competitors. Buy the rest, such as payroll.

## Incidents and reliability

What to do during an outage, and how to learn from it.

- ⭐ [Incident Response Guide](https://docs.pagerduty.com/ops-guides/incident-response-guide) by PagerDuty: Who does what while it is still burning. Read it before you need it.
- [Cloudflare outage on November 18, 2025](https://blog.cloudflare.com/18-november-2025-outage/) by Cloudflare (2025, 13 min): A public review of a very large outage: a permission change doubled a file, and the software could not load it.
- [Postmortem culture](https://sre.google/sre-book/postmortem-culture/) by Google SRE Book (2017, 10 min): Why blame hides the facts you need, and how to run reviews without it.
- [Postmortem of database outage of January 31](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/) by GitLab (2017, 19 min): A wrong delete, then backups that did not work. Test your own restore this week.
- [Being on-call](https://sre.google/sre-book/being-on-call/) by Google SRE Book (2017, 14 min): How to share the nights so that nobody burns out.
- [Implementing SLOs](https://sre.google/workbook/implementing-slos/) by Google SRE Workbook (2018, 38 min): Agree how reliable is reliable enough, then use that to choose between features and repairs.
- [How Complex Systems Fail](https://how.complexsystems.fail/) by Richard Cook (1998, 9 min): Eighteen short points. Big failures need several small ones at the same time.

## Security and compliance

The basics, SOC 2, privacy, and what your board should ask.

- ⭐ [The SOC2 starting seven](https://www.latacora.com/blog/2020/03/12/soc2-starting-seven/) by Latacora (2020, 16 min): Seven things to do before SOC 2 that also improve your security.
- [Security 101 for SaaS startups](https://github.com/forter/security-101-for-saas-startups) by Forter: What to do now and what can wait until you are bigger.
- [Prompt injection is not SQL injection](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection) by UK NCSC (2025, 8 min): Models do not separate instructions from data, so the usual fix does not exist. Limit what the AI can do.
- [The 18 CIS Critical Security Controls](https://www.cisecurity.org/controls/cis-controls-list) by CIS: A list of security basics to compare with your own company.
- [OWASP Top 10](https://top10.owasp.org/2025/) by OWASP (2025): The most serious web application risks. The 2025 list includes software supply chain failures.
- [Cyber Security Toolkit for Boards](https://www.ncsc.gov.uk/collection/board-toolkit) by UK NCSC (2023): Helps you talk about security with people who are not technical.
- [GDPR compliance checklist](https://gdpr.eu/checklist/) by GDPR.eu (10 min): A plain checklist for companies with users in the EU. It does not replace a lawyer.

## Cloud cost and vendors

Understand the bill, then negotiate it.

- ⭐ [What is FinOps?](https://www.finops.org/introduction/what-is-finops/) by FinOps Foundation (2026, 5 min): Engineers, finance and product own the cloud bill together.
- [AI FinOps Overview](https://www.finops.org/wg/finops-for-ai-overview/) by FinOps Foundation (2025, 17 min): How to track AI spending. Measure the cost of a successful result, not the cost of a token.
- [The Cost of Cloud, a Trillion Dollar Paradox](https://a16z.com/the-cost-of-cloud-a-trillion-dollar-paradox/) by Sarah Wang and Martin Casado, a16z (2021, 19 min): At scale, cloud spending can weigh on the value of the whole company.
- [Our cloud-exit savings will now top ten million over five years](https://world.hey.com/dhh/our-cloud-exit-savings-will-now-top-ten-million-over-five-years-c7d9b5bd) by David Heinemeier Hansson, 37signals (2024, 4 min): The cloud bill fell from $3.2 million to $1.3 million a year. One company with steady growth, so do your own sums.
- [Manage costs effectively](https://code.claude.com/docs/en/costs) by Claude Code docs (2026, 26 min): One vendor's published cost per developer for a coding agent, and ways to limit it. Useful for a first budget.
- [The SSO Wall of Shame](https://sso.tax/) by sso.tax: Vendors that charge much more for single sign-on. Check it before you agree on a price.
- [Standard contracts](https://commonpaper.com/standards/) by Common Paper: Free standard agreements written by lawyers, so you know what normal terms look like.

## Money, the board and the CEO

Explain technology to people who think in money and risk.

- ⭐ [How to present to executives](https://lethain.com/present-to-executives/) by Will Larson (2021, 8 min): Why these presentations go wrong, and a structure that works better.
- [Preparing a Board Deck](https://articles.sequoiacap.com/preparing-a-board-deck) by Sequoia (4 min): What the first board meetings should cover. Prepare just enough, and a written memo is fine.
- [Answer the Question!](https://www.kellblog.com/the-one-key-to-dealing-with-senior-executives-answer-the-question/) by Dave Kellogg (2012, 4 min): Give the answer first. Explain after that, if they ask.
- [Communication is The Job](https://boz.com/articles/communication-is-the-job) by Andrew Bosworth (2016, 5 min): Leaders connect people with information. Say nothing, and others will guess.
- [SaaS business model](https://stripe.com/guides/atlas/business-of-saas) by Stripe (19 min): Churn, margin and growth explained for people who build the product.
- [Default Alive or Default Dead?](https://www.paulgraham.com/aord.html) by Paul Graham (2015, 7 min): Will you reach profit on the money you have left? A CTO should know the answer too.
- [The Secret to Making Board Meetings Suck Less](https://review.firstround.com/the-secret-to-making-board-meetings-suck-less/) by First Round Review (2015, 14 min): Talk to each board member before the meeting, and send the material at least four days early.

## Due diligence and fundraising

What investors and buyers check, so you can check it first.

- ⭐ [Technology Due Diligence Checklist](https://akfpartners.com/growth-blog/technical-due-diligence-checklists) by AKF Partners (2025, 10 min): The questions a firm asks for investors and buyers, now with sections on AI.
- [Due diligence checklist](https://www.raphaelbauer.com/posts/due-diligence/) by Raphael Bauer (2024, 3 min): Links to a spreadsheet of questions that you grade red, yellow or green. Useful in your first weeks too.
- [Series A diligence checklist](https://www.ycombinator.com/library/3h-series-a-diligence-checklist) by Y Combinator: The documents investors ask for. Collect them before the round starts.
- [OpenSSF Scorecard](https://github.com/ossf/scorecard) by OpenSSF: A tool that scores the security practices of open source projects, yours or your dependencies.
- [The Legal Side of Open Source](https://opensource.guide/legal/) by Open Source Guides (14 min): License basics. Buyers will ask which licenses are in your product.
- [Bottlenecks of Scaleups](https://martinfowler.com/articles/bottlenecks-of-scaleups/) by Thoughtworks (2024): A series on what tends to break when a young company grows. Investors look for the same things.
- [Guide to Raising Venture Capital](https://www.holloway.com/g/venture-capital/preview) by Holloway (2019, free preview, paid): Explains terms and process, so you can follow the conversation about the round.

## Books

Seven books, some of them free.

- ⭐ [The Startup CTO's Handbook](https://github.com/ZachGoldberg/Startup-CTO-Handbook) by Zach Goldberg (free online): People, process and technology in one open book. Good for looking things up.
- [An Elegant Puzzle](https://lethain.com/elegant-puzzle/) by Will Larson (2019, paid): Team sizes, migrations and hiring in a department that grows fast.
- [Accelerate](https://itrevolution.com/product/accelerate/) by Nicole Forsgren, Jez Humble and Gene Kim (2018, paid): The research behind the DORA metrics.
- [Team Topologies](https://teamtopologies.com/book) by Matthew Skelton and Manuel Pais (2025, paid): How to shape teams so they do not spend their days waiting for each other.
- [Staff Engineer](https://staffeng.com/book/) by Will Larson (2021, paid): How senior engineers lead without a team reporting to them.
- [Software Engineering at Google](https://abseil.io/resources/swe-book) by Titus Winters, Tom Manshreck and Hyrum Wright (2020, free online): Looking after code for many years. Copy the thinking and leave the scale.
- [The Phoenix Project](https://itrevolution.com/product/the-phoenix-project/) by Gene Kim, Kevin Behr and George Spafford (2013, paid): A novel about an IT manager in trouble. Lend it to a colleague outside technology.

## Communities and newsletters

People who have the same problems as you.

- ⭐ [LeadDev](https://leaddev.com/) (free and paid): Articles, talks and events for people who lead engineers.
- [CTO Craft](https://ctocraft.com/) (free and paid): A community with coaching and events for CTOs.
- [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/) by Gergely Orosz (free and paid): How tech companies work from the inside.
- [Refactoring](https://refactoring.fm/) by Luca Rossi (free and paid): A weekly newsletter on engineering leadership and strategy.
- [Irrational Exuberance](https://lethain.com/) by Will Larson: The blog behind many links on this page.
- [engineering-management](https://github.com/charlax/engineering-management) by Charles-Axel Dein: A much longer list, for when this one is not enough.

<!-- LINKS:END -->

## How this list stays useful

- A script opens every link once a week and opens an issue when one is dead, with an archived copy if there is one.
- A new link has to replace an old one when a section is full.
- People who add a link must say if they are connected to it.

## Contribute

Found a dead link, or something better than what is here? Read [CONTRIBUTING.md](CONTRIBUTING.md) and send a pull request.

## License

[CC BY 4.0](LICENSE). Use it at work, change it and share it, as long as you say where it came from. The linked pages belong to their authors.
