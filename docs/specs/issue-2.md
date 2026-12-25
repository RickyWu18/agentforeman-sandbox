# 新增 `farewell(name)`，並讓它和 `greet(name)` 在沒有輸入時使用預設值

## 目標
新增 `farewell(name)`，回傳 `Goodbye, <name>!`。`farewell` 和現有的 `greet`（即 Owner 說的「hello」）在沒有輸入時，都使用預設名字 `World`。

預設值 `World` 和「沒有輸入」的定義，沿用先前提問中方案 A 的建議。Owner 要求加上預設值，但沒有另外指定內容。

## 行為
「沒有輸入」指不傳參數、傳入 `undefined`，或傳入空字串 `''`。

| 呼叫 | 回傳 |
|---|---|
| `greet()`、`greet(undefined)`、`greet('')` | `Hello, World!` |
| `farewell()`、`farewell(undefined)`、`farewell('')` | `Goodbye, World!` |
| `greet('Amy')` | `Hello, Amy!` |
| `farewell('Amy')` | `Goodbye, Amy!` |

- 其他輸入一律直接套入樣板字串，不做驗證或修剪。例如 `greet(null)` 回傳 `Hello, null!`，`farewell(0)` 回傳 `Goodbye, 0!`，`greet(' ')` 回傳 `Hello,  !`。
- 因此不能只用預設參數 `name = 'World'`（不會處理 `''`），也不能用 `name || 'World'`（會連 `null`、`0` 一起取代）。
- 修改現有的 `greet.js`。
- 在儲存庫根目錄新增 `farewell.js`，寫法比照 `greet.js`：使用 `'use strict'`、CommonJS，並以 `module.exports = farewell;` 匯出。
- 不新增任何相依套件。

## 不在範圍內
- 新增名為 `hello` 的函式，或更改 `greet` 的名稱。
- 型別檢查、修剪空白等其他輸入處理。
- 修改 README 或 CI 設定。

## 驗證方式
- 在 `greet.test.js` 保留原有測試，並新增測試確認 `greet()`、`greet(undefined)`、`greet('')` 都回傳 `Hello, World!`。
- 新增 `farewell.test.js`，使用 `node:test` 和 `node:assert`，以 `assert.strictEqual` 確認：
  - `farewell('Amy')` 回傳 `Goodbye, Amy!`。
  - `farewell()`、`farewell(undefined)`、`farewell('')` 都回傳 `Goodbye, World!`。
- 在儲存庫根目錄執行 `node --test`，全部通過。
- commit 訊息使用英文。
