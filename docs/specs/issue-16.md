# 新增 farewellWithTime(name)：道別時帶時段問候

## 決定事項

| 項目 | 決定 | 決定者 |
|---|---|---|
| 放在哪裡 | 新檔 `farewell-with-time.js` 提供 `farewellWithTime`，現有 `farewell` 不變 | owner（1a） |
| 時段與文字 | 英文四段，格式為 `Goodbye, <name>! <問候>` | owner（2a） |
| 時間來源 | 不接收時間參數，一律用現在時間和執行環境的本地時區 | owner（3c） |
| 無效的 `date` 輸入 | 不適用，因為沒有 `date` 參數 | 由 3c 推得 |
| 缺名字的定義 | 比照 `farewell` | owner（5a） |
| `greet`、`cheer`、`shout` 的缺值處理 | 不在本次處理，交由 #15 | owner（6） |
| 函式簽名 | 因 3c，由原提案的 `farewellWithTime(name, date)` 改為 `farewellWithTime(name)` | 我（依 3c 調整） |
| 實作方式 | 呼叫 `farewell(name)` 後接上問候，不重寫缺值規則 | 我（owner 未指定） |
| 測試方式 | 用 `node:test` 的 mock timers 固定現在時間 | 我（owner 未指定） |
| 完成標準與不做的項目 | 如下文「驗證方式」與「不在範圍內」 | 我（先前提出，owner 未另行指定） |

## 目標
新增一個道別函式，除了 `Goodbye, <name>!`，再依目前時段加一句問候。

## 行為
在儲存庫根目錄新增 `farewell-with-time.js`，使用 `'use strict'`、CommonJS，以 `module.exports = farewellWithTime;` 匯出。

`farewellWithTime(name)` 回傳 `farewell(name)` 的結果、一個半形空格，再接時段問候。時段依呼叫當下的本地時間（`new Date().getHours()`）判斷：

| 本地時間 | 問候 |
|---|---|
| 05:00–11:59 | `Have a good morning.` |
| 12:00–17:59 | `Have a good afternoon.` |
| 18:00–21:59 | `Have a good evening.` |
| 22:00–04:59 | `Good night.` |

例如晚上 19:00 呼叫 `farewellWithTime('Amy')`，回傳 `Goodbye, Amy! Have a good evening.`。

名字的處理與 `farewell` 相同：
- 不傳、`undefined`、`null`、`''`、只有空白的字串（含 Tab、換行、全形空格）都使用 `World`。
- 其他值照原樣套入，例如 `' Amy '`、`0`。

## 不在範圍內
- 修改 `farewell.js` 或其他現有檔案（包括 README）。
- `greet`、`cheer`、`shout` 的缺值處理（#15）。
- 傳入時間或指定時區的參數。
- 多語系、自訂時段或文字。
- 新增相依套件。

## 驗證方式
新增 `farewell-with-time.test.js`，使用 `node:test` 和 `node:assert`：

- 用 `t.mock.timers.enable({ apis: ['Date'], now })` 固定時間。`now` 以本地時間建立，例如 `new Date(2026, 0, 15, 5, 0).getTime()`，讓測試結果不受執行環境時區影響。
- 檢查每個時段的起訖：04:59、05:00、11:59、12:00、17:59、18:00、21:59、22:00，另加 00:00。
- 檢查缺名字的輸入：不傳、`undefined`、`null`、`''`、`'   '`、`'\t\n'`、`'\u3000'`。
- 檢查 `' Amy '` 和 `0` 照原樣套入。

完成條件：
- 在儲存庫根目錄執行 `node --test` 全部通過（含語法與格式檢查）。
- 變更只包含 `farewell-with-time.js` 和 `farewell-with-time.test.js` 兩個新檔。
- commit 訊息使用英文。