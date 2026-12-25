# 新增 `shout(name)`，回傳大寫的問候

## 目標
新增 `shout(name)`，回傳 `greet(name)` 問候語的大寫版本。

## 行為
`shout(name)` 等同於 `greet(name).toUpperCase()`。「問候」指現有 `greet.js` 的 `Hello, <name>!`。

| 呼叫 | 回傳 |
|---|---|
| `shout('Amy')` | `HELLO, AMY!` |
| `shout()`、`shout(undefined)`、`shout('')` | `HELLO, WORLD!` |

- 整句轉為大寫，包含名字。
- 預設值與其他輸入的處理沿用 `greet`，不另外驗證或修剪。例如 `shout(null)` 回傳 `HELLO, NULL!`。
- 在儲存庫根目錄新增 `shout.js`，寫法比照 `greet.js`：使用 `'use strict'`、CommonJS，以 `require('./greet')` 重用問候邏輯，並以 `module.exports = shout;` 匯出。
- 不新增任何相依套件。

## 不在範圍內
- 修改 `greet` 或 `farewell` 的行為。
- 為 `farewell` 新增大寫版本。
- 修改 README 或 CI 設定。

## 驗證方式
- 新增 `shout.test.js`，使用 `node:test` 和 `node:assert`，以 `assert.strictEqual` 確認：
  - `shout('Amy')` 回傳 `HELLO, AMY!`。
  - `shout()`、`shout(undefined)`、`shout('')` 都回傳 `HELLO, WORLD!`。
- 在儲存庫根目錄執行 `node --test`，全部通過。
- commit 訊息使用英文。
