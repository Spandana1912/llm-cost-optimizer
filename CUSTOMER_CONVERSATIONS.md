# Customer Conversations — LLM Cost Optimizer

**Interview date:** 22 December 2026  
**Project:** LLM Cost Optimizer  
**Purpose:** Understand how developers and professionals use LLM services, manage spending, select models, and deal with AI API costs.

---

# Interview 1 — G.K.S.V.

**Interviewee initials:** G.K.S.V.  
**Role:** Generative AI Engineer  
**Company:** Tata Consultancy Services (TCS)  
**Company stage:** Multinational corporation  
**Approximate monthly LLM API spending:** ₹1,000–₹1,500  
**Previous unexpected spending:** Approximately ₹5,000  
**Interview method:** Text conversation

## 1. Background and usage

G.K.S.V. works as a Generative AI Engineer at TCS. His team uses AI API services to power LLM-based applications.

## 2. Spending and cost management

The team's approximate monthly spending is ₹1,000–₹1,500. Earlier, the team had not configured usage limits, which resulted in spending increasing to approximately ₹5,000 without them realizing it.

The technical lead and project manager monitor the bills. The team has also developed an internal dashboard integrated with the main application backend to monitor LLM costs, token consumption, and failures.

They configure custom rate-per-minute and token-per-minute limits to prevent usage from exceeding their intended limits.

## 3. Model selection

The team uses frontier models for complex AI workflows and cheaper, smaller models for simpler tasks such as JSON conversion and classification.

They also fine-tune models for specific use cases so that certain tasks can run locally without requiring external LLM API calls.

When considering a switch to another model, G.K.S.V. would examine its context length and reasoning capabilities to determine whether it is suitable for the task.

## 4. Direct quotes

1. "Earlier we didn't set up any limits, so unknowingly we used more than our limits and the spending rose to 5000."
2. "Our Technical lead and also sometimes our project manager monitors the bills."
3. "We recently built a dashboard that monitors our LLM costs, Failures etc"
4. "We always use the frontier models for our complex AI workflows."
5. "For simple tasks like converting to json, or classification we use cheaper models, which have very less parameters and are highly efficient in such small tasks"
6. "If we require a better decision making and better reasoning I would also analyze the model capabilities"

## 5. Most surprising finding

The team had experienced unexpected cost increases because usage limits were not configured. They responded by developing their own cost-monitoring dashboard and introducing usage controls.

## 6. What this changed about the project

The optimizer should not simply recommend the cheapest available model. It should consider task complexity, context length, reasoning capabilities, and expected output quality.

The conversation also highlighted the importance of usage monitoring, token limits, and cost alerts as potential features.

---

# Interview 2 — R.P.

**Interviewee initials:** R.P.  
**Role:** Director  
**Company stage:** Larger company  
**Approximate monthly spending:** ₹1,999  
**Service used:** ChatGPT paid subscription  
**Interview method:** Text conversation  
**API customer qualification:** Not qualified — interviewee confirmed that he does not make API-based purchases.

## 1. Background and usage

R.P. uses ChatGPT from OpenAI to retrieve current financial information from Indian stock markets through public websites.

He pays approximately ₹1,999 for a ChatGPT subscription.

## 2. Spending and cost management

He has not experienced any unexpected changes in his subscription bill so far.

However, he mentioned that token-size limits could become a concern. He personally checks his subscription and usage.

During the conversation, he clarified that he does not purchase or pay for API usage separately.

## 3. Model selection

R.P. mentioned that using a more advanced reasoning mode could involve invoking a more capable model.

When asked what he would consider before switching to a cheaper model, he identified output quality and latency as important factors.

## 4. Direct quotes

1. "I use ChatGPT from OpenAI and it calls several public websites for retrieving current financial information from Indian stock markets"
2. "Not yet, but token size limits could be a concern"
3. "I check the bill and via paid subscription automated"
4. "I don't know..think harder may invoke more advanced model"
5. "Quality of results and latency"

## 5. Most surprising finding

Although he had not experienced unexpected billing increases, token-size limits were already a concern. He also prioritized output quality and latency when considering a model change.

## 6. What this changed about the project

This conversation reinforced the importance of considering quality, latency, and token limits alongside cost when recommending models.

It also highlighted the distinction between paid LLM subscriptions and direct API billing. This distinction is important when identifying the target customers for the optimizer.

**Note:** This is an additional user interview, not a qualified API-paying customer interview.

---

# Interview 3 — N.A.

**Interviewee initials:** N.A.  
**Role:** Project Owner  
**Company stage:** Project in building phase  
**Approximate monthly LLM API spending:** $100 USD  
**Provider mentioned:** OpenAI  
**Interview method:** Text conversation

## 1. Background and usage

N.A. is the owner of a project currently in its building phase. He uses LLM APIs to obtain high-quality outputs from capable models.

He reported spending approximately $100 per month on API usage.

## 2. Spending and cost management

Although his overall bill has not recently increased, he noticed that newer models consume more credits, even when handling smaller tasks.

Because of this, he shifted back to lighter-weight models within OpenAI to reduce unnecessary credit consumption.

He personally monitors API usage at the end of each day.

## 3. Model selection

N.A. selects models based on the task and its complexity.

He considers whether the output from a cheaper model actually meets his expectations and helps achieve the intended goal before switching.

This suggests that reducing API costs is important, but not at the expense of getting the expected output.

## 4. Direct quotes

1. "for getting the Best output from a good model I use the api"
2. "no the bill hasn't changed but after seeing the latest models, the credits are kind of burning more for smaller tasks so i shifted back to less weight models within openai itself"
3. "Like at the end of the day, I use see the usage."
4. "I see the task and the complexity and check-out to that model to work with it"
5. "I would see whether the output it gives is towards my goal or not. If it didn't match my expectation."

## 5. Most surprising finding

Even though his overall bill had not increased, newer models were consuming more credits for smaller tasks. He independently switched back to lighter-weight models within OpenAI.

## 6. What this changed about the project

The optimizer should identify opportunities to use smaller models for simpler tasks rather than automatically recommending the newest or most powerful models.

It should also communicate expected savings and output-quality trade-offs so that users can make informed decisions before switching models.

Daily usage tracking could also be a useful feature for individual developers and project owners.

---

# Cross-Interview Findings

The conversations revealed several recurring themes:

### 1. Cost monitoring and usage limits

G.K.S.V.'s team experienced unexpected spending when usage limits were not configured. This highlights the importance of monitoring token consumption and setting usage limits.

### 2. Model selection based on task complexity

Both G.K.S.V. and N.A. described choosing models based on the complexity of the task. Smaller models can handle simpler tasks, while more capable models are useful for complex workflows.

### 3. Cost is not the only consideration

Output quality, reasoning capabilities, context length, and latency influence whether users are willing to switch models.

### 4. Usage visibility

Users and engineering teams need visibility into their usage and spending. Monitoring dashboards and daily usage checks can help identify unnecessary consumption.

### 5. Different types of LLM customers

The conversations also highlighted the difference between users paying for ChatGPT subscriptions and developers paying directly for API usage. The optimizer's primary target audience is direct API users and teams managing API expenditure.

---

# Implications for the LLM Cost Optimizer

Based on the conversations, the following capabilities could provide value:

1. **Model comparison:** Compare models based on input and output pricing.
2. **Task-based recommendations:** Recommend suitable models based on task complexity.
3. **Cost estimation:** Estimate expected spending using token consumption and API pricing.
4. **Quality-aware recommendations:** Present cost savings alongside potential output-quality trade-offs.
5. **Usage monitoring:** Track token consumption and estimated API costs.
6. **Usage limits and alerts:** Help users identify and control excessive API usage.
7. **Model switching insights:** Highlight opportunities to replace expensive models with more economical alternatives.

---

# Interview Status and Qualification

| Interview | Interviewee | API-paying customer? | Status |
|---|---|---|---|
| 1 | G.K.S.V. | Yes, based on reported team API usage and spending | Completed |
| 2 | R.P. | No — ChatGPT subscription only | Additional interview |
| 3 | N.A. | Yes — OpenAI API usage confirmed | Completed |

**Total conversations:** 3  
**Confirmed API customer interviews:** 2  
**Additional subscription-user interview:** 1

**Remaining requirement:** One more qualified interview with a person who directly pays for LLM API usage.

*All interview quotations are reproduced from the text conversations. Interviewees are identified using initials for anonymity.*
