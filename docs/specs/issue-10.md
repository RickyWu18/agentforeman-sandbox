# farewell 收到 null 或只有空白的字串時回傳 Goodbye, World!

## 目標
`farewell(null)` 目前回傳 `Goodbye, null!`，只有空白的字串（例如 `"   "`）也會原樣套入。兩者都改為和沒給名字一樣，回傳 `Goodbye, World!`。

## 行為
在 `farewell.js` 中，下列輸入視為沒給名字，使用預設值 `World`：

- `undefined`（含不傳參數）
- `null`
- 空字串 `''`
- 只有空白的字串，即 `name.trim() === ''`。「空白」包含半形空格、Tab、換行、全形空格（`\u3000`）等 `trim()` 會移除的字元。

| 呼叫 | 回傳 |
|---|---|
| `farewell(null)` | `Goodbye, World!`（本次變更） |
| `farewell('   ')`、`farewell('\t\n')`、`farewell('\u3000')` | `Goodbye, World!`（本次變更） |
| `farewell()`、`farewell(undefined)`、`farewell('')` | `Goodbye, World!`（不變） |
| `farewell('Amy')` | `Goodbye, Amy!`（不變） |
| `farewell(' Amy ')` | `Goodbye,  Amy !`（不變） |
| `farewell(0)` | `Goodbye, 0!`（不變） |

- `trim()` 只用來判斷是否沒給名字。有內容的名字照原樣套入，不修剪前後空白。
- 非字串輸入的行為除 `null` 外都不變，也不能因此拋出錯誤。呼叫 `trim()` 前要先確認 `name` 是字串。
- 不要改用 `name || 'World'`，它會把 `0`、`false` 也換掉。

## 不在範圍內
- 修改 `greet.js` 或 `shout.js`。`greet(null)` 仍回傳 `Hello, null!`，`greet('   ')` 仍回傳 `Hello,    !`，`shout` 也維持現狀。
- 抽出 `greet` 與 `farewell` 共用的預設值邏輯。
- 修剪有內容的名字、型別檢查或其他輸入驗證。
- 修改 `docs/specs/` 中既有的 spec、README 或 CI 設定。

## 驗證方式
- 在 `farewell.test.js` 新增 `node:test` 測試，保留原有測試，以 `assert.strictEqual` 確認：
  - `farewell(null)`、`farewell('   ')`、`farewell('\t\n')`、`farewell('\u3000')` 都回傳 `Goodbye, World!`。
  - `farewell(' Amy ')` 回傳 `Goodbye,  Amy !`。
  - `farewell(0)` 回傳 `Goodbye, 0!`。
- 在儲存庫根目錄執行 `node --test`，全部通過。
- 變更的程式檔只有 `farewell.js` 和 `farewell.test.js`。
- 不新增相依套件，commit 訊息使用英文。
