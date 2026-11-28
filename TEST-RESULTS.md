# Gemini 代理配置测试报告

测试时间：2026-11-28（Asia/Shanghai）

- **baseURL**：`https://api.hanhegufei.online/v1beta`
- **协议**：Gemini 原生 `generateContent`（与 OpenCode `@ai-sdk/google` + `baseURL` 一致）

## 结论

| 项目 | 结果 |
|------|------|
| API Key / 连通性 | 通过（可拉取 `/v1beta/models` 列表） |
| 你提供的 OpenCode 模型 ID（7 个） | **全部不可用** |
| 该 Key 在代理上实际可调用的模型 | **7 / 18**（列表中有 11 个 404/502 或分组限制） |

## 你配置中的模型（逐项）

| 模型 ID | HTTP | 说明 |
|---------|------|------|
| `gemini-2.0-flash` | 404 | 分组无此模型 |
| `gemini-2.5-flash` | 404 | 分组无此模型 |
| `gemini-2.5-pro` | 404 | 分组无此模型 |
| `gemini-3.5-flash` | 404 | 分组无此模型（可用 `gemini-3.5-flash-lite`） |
| `gemini-3-flash-preview` | 404 | 当前分组不支持该接口 |
| `gemini-3-pro-preview` | 404 | 分组无此模型 |
| `gemini-3.1-pro-preview` | 502 | 上游 Bad Gateway（多次重试仍失败） |

## 同一 Key 下实测可用的模型

| 模型 ID | 延迟（约） | 抽样回复 |
|---------|------------|----------|
| `gemini-3.5-flash-lite` | ~0.7s | PASS |
| `gemini-3.6-flash` | ~3–4s | PASS |
| `gemini-3.7-flash` | ~3s | PASS |
| `gemini-3.7-flash-high` | ~5s | PASS |
| `gemini-3.8-flash` | ~4s | PASS |
| `gemini-3.8-flash-high` | ~4s | PASS |
| `gemini-3.1-flash-lite-preview` | ~3s | PASS |

`@ai-sdk/google` + 相同 `baseURL` 对上述可用模型调用正常。

## 建议

1. 将 OpenCode `models` 中的 ID 改为上表可用名称，或向代理商确认你购买分组支持哪些 ID。
2. 若需要 `gemini-2.5-*` / `gemini-3-pro-*`，需在代理后台换分组或升级套餐。
3. 本地复测：`GEMINI_API_KEY='你的key' npm test`