# TESTS.md

# Meterline – Testing Documentation

## 1. Overview

Meterline uses automated tests and build checks to validate its pricing calculations, optimization logic, input validation, and application reliability.

The testing process combines unit tests, API validation checks, static analysis, and production build verification.

## 2. Testing Tools

| Tool | Purpose |
|---|---|
| Vitest | Unit and automated tests |
| Zod | Runtime validation of API inputs and outputs |
| ESLint | Code quality and lint checks |
| TypeScript | Static type checking |
| Next.js Build | Production build verification |
| GitHub Actions | Automated CI checks on repository updates |

## 3. Test Coverage

### Optimization Engine

The engine tests validate the core cost calculation and optimization functionality, including:

- Monthly cost calculations based on request volume and token usage.
- Input and output token pricing.
- Cost comparisons between models.
- Optimization savings and percentage calculations.
- Workload-based cost calculations.
- Handling of different model pricing configurations.

### Input Validation and AI Intake

Validation tests cover the request and response schemas used by the AI intake workflow.

They help ensure that:
- Required fields are present.
- Invalid input is rejected.
- Input length restrictions are enforced.
- Model identifiers are validated against supported models.
- Invalid AI-generated responses do not enter the application workflow.

### API and Integration Checks

The application also uses manual integration checks for:

- Saving reports to Supabase.
- Retrieving reports through their public IDs.
- Submitting lead information.
- Associating leads with existing reports.
- Sending report emails through Resend.
- Handling invalid requests and unsuccessful email delivery.

## 4. Commands to Run Tests

Run the following commands from the project root:

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

Each command validates a different part of the application. Automated tests validate application logic, linting checks code quality, TypeScript checks type safety, and the production build verifies that the application can be compiled for deployment.

## 5. Continuous Integration

GitHub Actions runs the configured CI workflow whenever changes are pushed to the repository.

The workflow checks the application through the configured automated quality and build steps. A successful CI run provides an additional verification layer before deployment.

## 6. Manual End-to-End Verification

The following user flows are manually checked:

1. Open the Meterline application.
2. Enter workload and token usage details.
3. Generate an optimization result.
4. Review the estimated baseline cost and optimized cost.
5. Compare the three lowest-cost model alternatives.
6. Generate and save a shareable report.
7. Open the public report URL.
8. Submit the lead capture form.
9. Verify that the lead is stored in Supabase.
10. Verify report email delivery to the permitted test recipient.

## 7. Known Limitations

- API rate limiting currently uses in-memory counters and is not shared across serverless instances.
- Resend's onboarding sender restricts delivery to the registered account email until a sending domain is verified.
- Manual integration checks do not replace a dedicated automated end-to-end test suite.
- Performance under high concurrent traffic has not been established through a formal load test.

## 8. Testing Philosophy

Meterline prioritizes correctness in cost calculations because inaccurate pricing estimates can lead to misleading optimization recommendations. Input validation, type checking, automated tests, and deployment checks are used together to reduce errors and maintain application reliability.