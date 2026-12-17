/**
 * Minimal Agent demo (no API key, no dependencies)
 * Run: node agent-demo.mjs
 *
 * Shows the core loop: LLM decides -> tool call -> tool result -> LLM answers.
 */
const tools = {
  get_time: async () => ({ now: new Date().toISOString() }),
  calculator: async ({ expression }) => {
    if (!/^[0-9+\-*/().\s]+$/.test(expression)) throw new Error("invalid expression");
    // eslint-disable-next-line no-new-func
    return { expression, result: Function(`"use strict"; return (${expression})`)() };
  },
};

const toolSchemas = [
  { name: "get_time", description: "Get current ISO time", parameters: {} },
  { name: "calculator", description: "Evaluate math expression", parameters: { expression: "string" } },
];

// Mock LLM: a tiny rule-based stand-in so the agent loop is runnable without an API key.
// Replace this function with a real LLM API call (OpenAI/Anthropic/etc.) to make it real.
async function mockLLM(messages) {
  const last = messages[messages.length - 1];
  const userText = messages.find((m) => m.role === "user")?.content || "";

  // After seeing a tool result, produce final answer.
  if (last.role === "tool") {
    const results = messages.filter((m) => m.role === "tool").map((m) => m.content).join("; ");
    return { role: "assistant", content: `根據工具結果回答：${results}` };
  }

  // Decide which tool to call based on the question.
  if (/時間|time|幾點/i.test(userText)) {
    return { role: "assistant", tool_calls: [{ id: "call_1", name: "get_time", args: {} }] };
  }
  if (/[0-9]+\s*[\+\-\*\/]/.test(userText)) {
    const expr = userText.match(/[0-9+\-*/().\s]+/)[0].trim();
    return { role: "assistant", tool_calls: [{ id: "call_1", name: "calculator", args: { expression: expr } }] };
  }
  return { role: "assistant", content: "我不需要工具，直接回答：請給我可計算的算式或詢問時間。" };
}

async function runAgent(goal) {
  const messages = [
    { role: "system", content: "You are a helpful agent. Use tools when needed." },
    { role: "user", content: goal },
  ];

  for (let step = 0; step < 5; step++) {
    console.log(`\n--- step ${step + 1} ---`);
    const reply = await mockLLM(messages); // <- swap with real LLM API call
    messages.push(reply);

    if (!reply.tool_calls?.length) {
      console.log("FINAL:", reply.content);
      return reply.content;
    }

    for (const call of reply.tool_calls) {
      console.log("TOOL CALL:", call.name, call.args);
      const tool = tools[call.name];
      const result = tool ? await tool(call.args) : { error: `unknown tool: ${call.name}` };
      console.log("TOOL RESULT:", result);
      messages.push({ role: "tool", tool_call_id: call.id, name: call.name, content: JSON.stringify(result) });
    }
  }
  throw new Error("max steps reached");
}

const goal = process.argv[2] || "現在幾點？另外 12*(3+4) 等於多少也順便算";
console.log("USER:", goal);
runAgent(goal).catch((e) => { console.error(e.message); process.exit(1); });
