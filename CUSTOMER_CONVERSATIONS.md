# Customer Conversations — LLM Cost Optimizer

**Interview date:** 22 December 2026  
**Purpose:** Understand how developers and teams manage LLM API spending, select models, and handle unexpected costs.

---

## Interview 1 — G.K.S.V. (Qualified API Customer)

- **Role & Company:** Generative AI Engineer, Tata Consultancy Services (TCS) — Multinational corporation
- **Monthly LLM API spend:** ₹1,000–₹1,500 (spiked to ~₹5,000 previously)
- **Method:** Text conversation

G.K.S.V.'s team builds LLM-powered applications using external APIs. Earlier, they had no usage limits configured and unexpectedly burned ~₹5,000 before noticing. In response, the technical lead and project manager began monitoring bills closely, and the team built an internal dashboard tracking token consumption, costs, and failures alongside custom RPM/TPM caps.

For model selection, they pair frontier models with complex workflows and route simpler tasks like JSON conversion and classification to smaller, cheaper models—or fine-tuned local models. Before switching models, G.K.S.V. evaluates context length and reasoning capability.

**Direct quotes:**
- *"Earlier we didn't set up any limits, so unknowingly we used more than our limits and the spending rose to 5000."*
- *"For simple tasks like converting to json, or classification we use cheaper models, which have very less parameters and are highly efficient in such small tasks."*

**What this changed:** Reinforced that Meterline must factor in task complexity and quality requirements—not just blindly recommend the cheapest model—and inspired usage-cap awareness.

---

## Interview 2 — R.P. (Additional Interview — Non-Qualifying)

- **Role & Company:** Director, Larger company
- **Monthly spend:** ₹1,999 (ChatGPT paid subscription — **does not pay for API usage**)
- **Method:** Text conversation

R.P. uses a paid ChatGPT subscription to pull Indian stock market data from public websites. He has not experienced unexpected billing changes since subscriptions are fixed-rate, though he noted token-size limits are a growing concern. He personally checks his subscription usage and cited output quality and latency as the key criteria before switching to a cheaper model.

**Direct quotes:**
- *"I check the bill and via paid subscription automated."*
- *"Not yet, but token size limits could be a concern."*
- *"Quality of results and latency."*

**What this changed:** Clarified the boundary between flat-rate consumer subscriptions and metered API billing—helping sharpen Meterline's ICP on direct API buyers.

---

## Interview 3 — N.A. (Qualified API Customer)

- **Role & Company:** Project Owner, Early-stage building phase
- **Monthly LLM API spend:** ~$100 USD (OpenAI API)
- **Method:** Text conversation

N.A. uses OpenAI's API to get high-quality outputs for his project and checks usage daily at the end of each day. While his total bill hadn't spiked, he noticed newer flagship models were burning credits disproportionately fast on smaller tasks, so he proactively shifted simpler workloads back to lighter-weight OpenAI models. He evaluates cheaper models by testing whether their output still meets his goal.

**Direct quotes:**
- *"no the bill hasn't changed but after seeing the latest models, the credits are kind of burning more for smaller tasks so i shifted back to less weight models within openai itself."*
- *"Like at the end of the day, I use see the usage."*

**What this changed:** Validated the need for task-level model downgrades and clear quality-vs-savings trade-offs so developers can safely move smaller tasks off flagship models.

---

## Interview Status

| # | Initials | API-Paying Customer? | Status |
|---|---|---|---|
| 1 | G.K.S.V. | Yes (team API spend) | Completed |
| 2 | R.P. | No (ChatGPT subscription only) | Extra (non-qualifying) |
| 3 | N.A. | Yes (OpenAI API, ~$100/mo) | Completed |

**Qualified API interviews completed:** 2 of 3 required (**1 more qualifying API-paying customer interview to be added after tonight's outreach**).
