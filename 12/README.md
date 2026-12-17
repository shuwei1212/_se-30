# 12 - 從 LLM API 到 Agent：怎麼建構出來的（自學筆記）

目標：用「自己動手 + AI 輔助」理解一個 Agent 系統是怎麼從最基本的 LLM API 一步步長出來的。

## 1. 一句話心智模型

- **LLM API**：給一串訊息（messages）→ 回一段文字/結構化結果（下一個 token 的機率產物）。
- **Chatbot**：把多輪 messages 存起來重送，形成「有上下文的對話」。
- **Tool Use / Function Calling**：讓模型不只回文字，還能要求「呼叫某個工具」並給參數。
- **Agent**：把「模型推理 + 工具呼叫 + 觀察結果 + 再推理」放進一個迴圈，直到完成目標。

可以把 Agent 看成：

```text
while (not done):
  action = LLM(plan + context + tool_results)
  if action is final_text: return action
  if action is tool_call: tool_results += run(tool_call)
```

## 2. 從 0 到 Agent 的建構階梯

### Level 0：單次 LLM API 呼叫
- 輸入：`system` + `user`
- 輸出：一段回答
- 限制：不會記憶、不會查資料、不會做事

關鍵概念：prompt、messages、temperature、max tokens、streaming。

### Level 1：多輪對話（記憶 = 重送歷史）
- 把每輪 user/assistant 訊息存到陣列再送回去
- 問題：歷史變長 → 成本/延遲上升、上下文爆掉
- 常見解法：摘要、滑動視窗、向量檢索（RAG）只塞相關片段

### Level 2：工具呼叫（Function Calling）
模型輸出不再只是文字，而是結構化的 tool call：

```json
{
  "tool": "get_weather",
  "arguments": { "city": "Taipei" }
}
```

系統（不是模型）負責真的執行工具，再把結果餵回模型：

```text
user -> LLM -> tool_call -> run tool -> tool_result -> LLM -> final answer
```

重點：**模型提出意圖，程式負責執行與權限控管**。

### Level 3：Agent 迴圈（ReAct / Plan-Act-Observe）
- **Plan**：拆解目標
- **Act**：選工具/行動
- **Observe**：讀工具結果
- **Reflect/Repeat**：修正直到完成

這就是「自主感」的來源：不是魔法，是受控的迴圈。

### Level 4：實用 Agent 需要的工程配件
- **工具介面**：清楚的名稱、描述、JSON schema、錯誤格式
- **狀態管理**：messages、工作記憶、長期記憶
- **停止條件**：最大步數、超時、完成判定（避免無限 loop）
- **觀測性**：log 每一步（想法摘要/工具/參數/結果/耗時）
- **安全**：權限最小化、檔案/網路/指令白名單、敏感資料遮罩、人工確認
- **評估**：用固定任務集測試成功率、成本、是否亂用工具

## 3. 最小 Agent 偽碼（核心其實很小）

```js
const messages = [
  { role: "system", content: "You are a helpful agent. Use tools when needed." },
  { role: "user", content: goal }
];

for (let step = 0; step < MAX_STEPS; step++) {
  const res = await llm.chat({ messages, tools });
  messages.push(res.assistantMessage);

  if (!res.toolCalls?.length) return res.text; // 完成

  for (const call of res.toolCalls) {
    const result = await runTool(call.name, call.args); // 真正執行在本地程式
    messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
  }
}
throw new Error("max steps reached");
```

關鍵認知：Agent 的「能力邊界」主要由 **你給它的工具** 決定，而不是模型本身。

## 4. 一個具體例子（追蹤一次執行）

使用者：「幫我找出專案裡哪個檔案定義了 /api/messages，並說明它做什麼」

1. LLM：決定先搜尋 → tool call `grep("/api/messages")`
2. 程式：執行 grep，回傳 `09/src/worker.js:...`
3. LLM：再讀檔 → tool call `read("09/src/worker.js")`
4. 程式：回傳檔案內容
5. LLM：根據觀察結果整理答案（不再呼叫工具）→ 回覆使用者

=> 這就是 agentic coding tool 的基本工作方式。

## 5. 怎麼用 AI 教會自己（可操作的學習法）

### A. 先搭「最小可跑」再擴充
1. 只做單次 chat completion
2. 加 messages 歷史（多輪）
3. 加 1 個工具（例如 `calculator` 或 `get_time`）
4. 把它改成 while-loop agent
5. 加第 2、3 個工具（讀檔/搜尋/HTTP）
6. 加最大步數、錯誤處理、log

### B. 對 AI 下的好 Prompt（學習用）
- 「用 100 行內 JavaScript 寫一個最小 tool-calling agent，不要用框架，逐行註解。」
- 「把這段 agent loop 的每一步對應到 ReAct（Thought/Action/Observation）解釋。」
- 「給我 5 個會讓這個 agent 失控的案例，並示範怎麼防。」
- 「不要直接給答案：用提問方式帶我自己推導出為什麼需要 tool result 回填。」

### C. 自我檢查題（能回答就真的懂了）
- 為什麼工具執行一定要在模型外部？
- `messages` 為什麼會越來越貴？怎麼控制？
- 沒有停止條件會發生什麼事？
- tool schema 寫不清會造成什麼 bug？
- 什麼時候不該用 agent（單次 prompt 就夠）？

## 6. 常見迷思

- 「Agent = 更聰明的模型」→ 其實多半是 **系統設計**（迴圈+工具+狀態+護欄）。
- 「模型自己執行了工具」→ 不是，模型只產生呼叫意圖；執行者是你的程式。
- 「Agent 一定比單次 prompt 好」→ 不一定；更慢更貴也更容易出錯，能不用就不用。

## 7. 延伸學習地圖

- Function/Tool Calling、Structured Output（JSON schema）
- ReAct / Plan-and-Execute / Multi-agent
- MCP（Model Context Protocol，工具/資源的標準介面）
- RAG（檢索增強）與記憶設計
- Agent 評測與安全（prompt injection、權限隔離、sandbox）

## 8. 我從這個主題學到的結論

Agent 不是黑盒魔法，而是一個可拆解的工程系統：**LLM 負責決策，工具負責行動，迴圈負責推進，護欄負責安全**。先做最小版本，再一層層加能力，最容易真正理解。
