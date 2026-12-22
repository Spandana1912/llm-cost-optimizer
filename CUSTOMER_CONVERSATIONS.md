# Customer Interview 1 — Vaibhav (TCS)

**Interview date:** 22 December 2026  
**Interviewee:** Grandhi Krishna Sri Vaibhav  
**Role:** Gen AI Engineer  
**Company stage:** Multinational corporation (TCS)  
**Approximate monthly LLM API spend:** ₹1,000–₹1,500 
**Interview method:** Text conversation

### Key findings

Vaibhav works with AI API services that power LLM-based applications. His team previously experienced unexpected cost increases because usage limits had not been configured. Their spending rose to approximately 5,000 before they introduced better monitoring.

The technical lead and project manager monitor costs through an internally developed dashboard integrated with the main application backend. The dashboard tracks LLM costs, token consumption, and failures. The team also configures custom rate-per-minute and token-per-minute limits to control usage.

For model selection, the team uses frontier models for complex workflows and cheaper, smaller models for simpler tasks such as JSON conversion and classification. They also fine-tune models for specific use cases that can run locally without external LLM API calls.

### Direct quotes

1. "Earlier we didn't set up any limits, so unknowingly we used more than our limits and the spending rose to 5000."
2. "Our Technical lead and also sometimes our project manager monitors the bills."
3. "We recently built a dashboard that monitors our LLM costs, Failures etc."
4. "We always use the frontier models for our complex AI workflows."
5. "For simple tasks like converting to json, or classification we use cheaper models."
6. "If we require a better decision making and better reasoning I would also analyze the model capabilities."

### Most surprising finding

The team had already experienced a significant cost increase due to missing usage limits and responded by building its own cost-monitoring dashboard. This suggests that cost visibility and usage controls are important practical needs.

### What this changed about the project

The optimizer should not only recommend cheaper models. It should also consider task complexity, context length, reasoning capabilities, token usage, and usage limits. Cost monitoring and alerts could also be valuable features.

### Follow-up information to confirm

- Currency of the monthly spending estimate.
- Whether the interviewee explicitly agrees to being quoted anonymously by initials.
- Which LLM API providers the team actually uses.
