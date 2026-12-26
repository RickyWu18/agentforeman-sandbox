# 新增 cheer(name)

## 目標
新增 `cheer(name)`，回傳 `Go, <name>!`。沒給名字時使用 `World`。

## 行為
在儲存庫根目錄新增 `cheer.js`，寫法比照 `greet.js`：使用 `'use strict'`、CommonJS，以 `module.exports = cheer;` 匯出。

「沒給名字」的定義沿用 `greet.js`：不傳參數、傳入 `undefined` 或空字串 `''`。

| 呼叫 | 回傳 |
|---|---|
| `cheer('Amy')` | `Go, Amy!` |
| `cheer()`、`cheer(undefined)`、`cheer('')` | `Go, World!` |

其他輸入和 `greet` 一樣直接套入字串，不做驗證或修剪。例如 `cheer(null)` 回傳 `Go, null!`，`cheer('   ')` 回傳 `Go,    !`。

注意：`farewell.js` 另外把 `null` 和只有空白的字串也視為沒給名字。issue 指定比照 `greet.js`，所以 `cheer` 不採用這個規則。

## 不在範圍內
- 修改任何現有檔案（包括 `greet.js`、README、`docs/`）。
- 型別檢查、修剪空白等其他輸入處理。
- 抽出共用的預設值邏輯。
- 新增相依套件。

## 驗證方式
- 新增 `cheer.test.js`，使用 `node:test` 和 `node:assert`，以 `assert.strictEqual` 確認：
  - `cheer('Amy')` 回傳 `Go, Amy!`。
  - `cheer()`、`cheer(undefined)`、`cheer('')` 都回傳 `Go, World!`。
- 在儲存庫根目錄執行 `node --test`，全部通過（包含語法與格式檢查：LF 換行、無行尾空白、不用 Tab 縮排、檔尾恰好一個換行）。
- 變更只包含兩個新增的檔案：`cheer.js` 和 `cheer.test.js`。
- commit 訊息使用英文。
