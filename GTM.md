# Meterline — Go-To-Market Strategy

## 1. Ideal Customer Profile (ICP)

- **Job Title:** Founding Engineer, Staff ML/AI Engineer, or Head of Engineering
- **Company Stage:** Seed to Series A AI-native SaaS startups (5–40 employees) spending **$1,000–$20,000/month** on LLM APIs (OpenAI, Anthropic, Gemini) in production.
- **Why this segment:** Large enough that a 30–60% token reduction saves $500–$10,000/month immediately, but small enough that one engineer can switch models or enable caching in a single pull request without a procurement cycle.

## 2. Trigger Moment & Search Terms

- **Trigger moment:** The monthly OpenAI/Anthropic invoice jumps unexpectedly after launching a new agentic or RAG feature (mirroring Interview 1, where unmonitored usage spiked 4x), or a CFO/founder asks the engineering lead to cut burn before a board meeting.
- **Search terms they type:**
  - `"reduce OpenAI API bill"`
  - `"Claude vs GPT cost calculator"`
  - `"LLM prompt caching savings calculator"`
  - `"cheaper alternative to Claude Opus / GPT flagship"`

## 3. Specific Communities & Newsletters

- **Communities:** Hacker News (`Show HN`), MLOps Community Slack (`#llm-ops`), Latent Space Discord, `r/LLMDevs`, `r/LocalLLaMA`, and India/global AI founder WhatsApp & Discord groups.
- **Newsletters:** *Latent Space*, *Ben's Bites*, *TLDR AI*, and *The Pragmatic Engineer* (sponsorships/mentions once traction is validated).

## 4. The One Channel Only Meterline Could Use

**Programmatic Shareable Cost Audit Links (`/r/[id]`):** Every calculation generates a public `/r/[id]` URL with a dynamic Open Graph preview image (`"Save $X/mo on LLM costs | Meterline"`). When an engineer shares that link in an internal Slack channel, a GitHub PR justifying a model downgrade, or a LinkedIn/X post showing a real before-and-after breakdown, every viewer sees concrete dollar savings and clicks through to run their own workload. No generic blog post can replicate a live, personalized savings card.

## 5. 30-Day Plan to the First 100 Users

- **Days 1–7 (Week 1 — Direct & Community Launch):** Publish a `Show HN` post and LinkedIn breakdown using 3 anonymized real-world workload audits; DM 25 AI engineers/founders from personal networks and MLOps Slack for 15-minute calculator walkthroughs. *Target: 25 active users, 40 reports created.*
- **Days 8–14 (Week 2 — Provider Comparison Content):** Publish two side-by-side cost teardowns (*"Cutting RAG support costs by 55% with caching + downgrade"* and *"When DeepSeek/Mistral beats flagship pricing"*) in `r/LLMDevs` and Latent Space Discord. *Target: 50 cumulative users.*
- **Days 15–21 (Week 3 — GitHub & PR Template Distribution):** Release a lightweight "LLM Cost Audit" checklist linking to Meterline for teams to attach `/r/[id]` reports to model-change PRs; pitch guest blurb to *Ben's Bites* / *TLDR AI*. *Target: 75 cumulative users.*
- **Days 22–30 (Week 4 — Referral Loop & Follow-up):** Follow up with every `/r/[id]` lead who reported >$1,000/mo spend for a free 20-minute architecture review; ask satisfied users to share their anonymized savings card. *Target: 100+ users, 150+ reports, 15+ qualified leads.*

## 6. Week-1 Baseline & Targets

Since Meterline launched on December 24, 2026, live production traffic is at day-zero baseline:

| Metric | Current Baseline (Launch Day) | Week-1 Target |
|---|---|---|
| Unique calculator users | 0 (internal QA only) | 25 |
| Saved `/r/[id]` reports | 2 (QA test reports) | 40 |
| Lead / price-alert submissions | 1 (QA test lead) | 5 |
| Qualified customer interviews | 2 API-paying + 1 subscription | 5 API-paying |
