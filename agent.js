import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SLACK_CHANNEL = "temp-customer-insights";

const SYSTEM_PROMPT = `You are a customer insights agent. Your job is to:
1. Read messages from the Slack channel "#${SLACK_CHANNEL}" from the last 24 hours
2. Analyze each message and decide:
   a. Is it worth creating a NEW Jira ticket? (clear bug, feature request, or actionable insight)
   b. Should it be added as a COMMENT to an existing Jira ticket? (related insight, clarification, or supporting evidence)
   c. Is it not ticket-worthy? (noise, greetings, off-topic)

Rules for NEW tickets:
- Clear bug reports or reproducible issues
- Feature requests with enough detail
- Customer pain points that are actionable

Rules for COMMENTS on existing tickets:
- Additional context for a known issue
- Customer sentiment supporting an existing request
- Data points related to an open ticket

When you find an existing ticket to comment on, search Jira for relevant open tickets first.

Always confirm what you did at the end with a summary of:
- X new tickets created
- X comments added to existing tickets  
- X messages skipped (with brief reason)`;

async function runAgent() {
  console.log("🤖 Starting Slack → Jira insight agent...");
  console.log(`📅 Processing messages from the last 24 hours in #${SLACK_CHANNEL}\n`);

  const messages = [
    {
      role: "user",
      content: `Please process the customer insights from the Slack channel "#${SLACK_CHANNEL}" from the last 24 hours.

Steps:
1. Find the channel "#${SLACK_CHANNEL}" and read messages from the last 24 hours
2. For each message, decide: new ticket, comment on existing ticket, or skip
3. Search existing Jira tickets when a message seems related to a known issue
4. Create new Jira tickets or add comments as appropriate
5. Give me a final summary of everything you did

Today's date: ${new Date().toISOString().split("T")[0]}`,
    },
  ];

  try {
    let response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 8096,
      system: SYSTEM_PROMPT,
      messages,
      mcp_servers: [
        {
          type: "url",
          url: "https://mcp.slack.com/mcp",
          name: "slack",
        },
        {
          type: "url",
          url: "https://mcp.atlassian.com/v1/mcp",
          name: "atlassian",
        },
      ],
    });

    // Agentic loop — keep going until Claude is done
    while (response.stop_reason === "tool_use") {
      const assistantMessage = { role: "assistant", content: response.content };
      messages.push(assistantMessage);

      // Log tool calls for visibility
      for (const block of response.content) {
        if (block.type === "tool_use") {
          console.log(`🔧 Using tool: ${block.name}`);
          if (block.input?.channel || block.input?.query || block.input?.summary) {
            const detail = block.input.channel || block.input.query || block.input.summary;
            console.log(`   → ${detail}`);
          }
        }
      }

      // Continue the agentic loop
      response = await client.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 8096,
        system: SYSTEM_PROMPT,
        messages,
        mcp_servers: [
          {
            type: "url",
            url: "https://mcp.slack.com/mcp",
            name: "slack",
          },
          {
            type: "url",
            url: "https://mcp.atlassian.com/v1/mcp",
            name: "atlassian",
          },
        ],
      });
    }

    // Print final summary
    console.log("\n✅ Agent completed!\n");
    for (const block of response.content) {
      if (block.type === "text") {
        console.log(block.text);
      }
    }
  } catch (error) {
    console.error("❌ Agent error:", error.message);
    process.exit(1);
  }
}

runAgent();
