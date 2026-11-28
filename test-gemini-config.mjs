import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("请设置环境变量 GEMINI_API_KEY");
  process.exit(1);
}
const BASE_URL =
  process.env.GEMINI_BASE_URL ?? "https://api.hanhegufei.online/v1beta";

const google = createGoogleGenerativeAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

const configModels = [
  "gemini-2.0-flash",
  "gemini-2.5-flash",
  "gemini-2.5-pro",
  "gemini-3.5-flash",
  "gemini-3-flash-preview",
  "gemini-3-pro-preview",
  "gemini-3.1-pro-preview",
];

const workingModels = [
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash",
  "gemini-3.1-flash-lite-preview",
];

async function tryModel(modelId) {
  const start = Date.now();
  try {
    const { text } = await generateText({
      model: google(modelId),
      prompt: "Reply with exactly one word: PASS",
      maxOutputTokens: 32,
    });
    return {
      modelId,
      ok: true,
      ms: Date.now() - start,
      text: text.trim().slice(0, 80),
    };
  } catch (err) {
    return {
      modelId,
      ok: false,
      ms: Date.now() - start,
      text: String(err.message ?? err).slice(0, 120),
    };
  }
}

console.log(`baseURL: ${BASE_URL}\n`);

for (const label of [
  ["OpenCode 配置中的模型", configModels],
  ["代理当前可用的模型（抽样）", workingModels],
]) {
  console.log(`=== ${label[0]} ===`);
  for (const modelId of label[1]) {
    const r = await tryModel(modelId);
    console.log(
      `${r.ok ? "PASS" : "FAIL"} ${modelId} (${r.ms}ms) — ${r.text}`,
    );
  }
  console.log();
}