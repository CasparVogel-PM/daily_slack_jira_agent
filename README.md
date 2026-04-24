# Slack → Jira Insight Agent

A daily automated agent that reads customer insights from Slack and creates or updates Jira tickets using Claude AI.

## What it does

Every day at 8:00 AM UTC, the agent:
1. Reads messages from `#temp-customer-insights` posted in the last 24 hours
2. Analyzes each message with Claude
3. **Creates a new Jira ticket** for clear bugs, feature requests, or actionable insights
4. **Adds a comment to an existing ticket** for supporting insights or related context
5. **Skips** noise, greetings, or off-topic messages
6. Logs a summary of everything it did

## Setup

### 1. Fork / clone this repo to your GitHub account

### 2. Add your API key as a GitHub Secret

Go to your repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

| Secret name | Value |
|---|---|
| `ANTHROPIC_API_KEY` | Your key from [console.anthropic.com](https://console.anthropic.com) |

> The agent uses your Slack and Jira MCP connections from Claude.ai — no extra tokens needed for those.

### 3. Adjust the schedule (optional)

In `.github/workflows/daily-agent.yml`, change the cron expression:

```yaml
- cron: "0 8 * * *"   # 8:00 AM UTC daily
- cron: "0 7 * * 1-5" # 7:00 AM UTC, weekdays only
```

Use [crontab.guru](https://crontab.guru) to build your schedule.

### 4. Run manually to test

Go to **Actions** → **Daily Slack → Jira Insight Agent** → **Run workflow**

## Extending the agent

To add more steps to the workflow, edit the `SYSTEM_PROMPT` in `agent.js`. For example:

```js
// Add after the existing rules:
- Also post a daily digest summary to #product-team in Slack
- Label tickets with the customer tier if mentioned
- Assign tickets to the on-call engineer
```

The agent is designed to be extended — just describe new behavior in plain English in the system prompt.

## Project structure

```
slack-jira-agent/
├── agent.js                        # Main agent logic
├── package.json
└── .github/
    └── workflows/
        └── daily-agent.yml         # GitHub Actions schedule
```