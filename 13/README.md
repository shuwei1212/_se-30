# 13 - 用 AI 和 minilib 學 Lean 數學證明

## 這次做了什麼

- 沒有找到現成的 `minilib` 套件/資料夾（本 repo 內搜尋無結果），所以我用 AI 輔助自己做了一個**極小的 minilib**：`Minilib.lean`（無 import，從零定義自然數與加法，並完成證明）。
- 環境限制：這台機器目前沒有安裝 `lean`/`lake`（指令不存在），所以我用「Lean 官方教學/lean4 教學範例 + AI 對照」的方式學習與檢查證明結構；`Minilib.lean` 是可放進 Lean 4 環境直接檢查的檔案。

## Minilib 內容（我寫/看懂的證明）

`Minilib.lean` 做了三件事：

1. **定義資料**（歸納型別）
   - `MyNat`：只有 `zero` 和 `succ` 兩個建構子（自然數的皮亞諾定義）。
2. **定義函式**（遞迴）
   - `add n m`：對第二個參數 `m` 做遞迴
     - `add n zero = n`
     - `add n (succ m) = succ (add n m)`
3. **證明定理**
   - `add_zero : add n .zero = n`（用 `rfl`，靠定義直接成立）
   - `add_succ : add n (.succ m) = .succ (add n m)`（用 `rfl`）
   - `zero_add : add .zero n = n`（對 `n` 做歸納）
   - `succ_add : add (.succ n) m = .succ (add n m)`（對 `m` 做歸納）
   - `add_comm : add n m = add m n`（對 `m` 做歸納，重用前面引理）
   - 邏輯小例子：`and_swap`（命題即型別 / 證明即值）

## 我看懂了 Lean 證明什麼？

我看懂的重點不是「背戰術」，而是 Lean 把「證明」變成**可被型別檢查器驗證的物件**：

- **命題 = 型別（Prop）**，例如 `add n .zero = n` 是一個型別。
- **證明 = 該型別的一個值（term）**。只要你能構造出這個值，Lean 就接受它。
- `theorem`/`lemma` 本質上就是「宣告一個名字，並給它一個證明項（proof term）」。
- tactic（像 `rfl`、`simp`、`induction`、`exact`）只是**幫你產生 proof term 的工具**；最後真正被檢查的還是那個 term。

以 `zero_add` 為例（見 `Minilib.lean`）：

- 目標：對所有 `n`，`add .zero n = n`
- 對 `n` 做歸納：
  - `n = zero`：目標變成 `add .zero .zero = .zero`，這正好是 `add` 的第一條定義，所以 `rfl`。
  - `n = succ n`：有歸納假設 `ih : add .zero n = n`，目標是 `add .zero (succ n) = succ n`。
    - 先用 `add` 的第二條定義把左邊化成 `succ (add .zero n)`
    - 再用 `ih` 改寫成 `succ n`
    - 兩邊相同，完成。

這讓我理解：Lean 證明常常就是「**展開定義 + 套用已知等式/歸納假設 + 直到兩邊同一**」。

## 為何那樣就算證明完畢？

因為 Lean 的核心只相信一件事：**型別檢查（type checking）**。

一個定理宣告長這樣：

```lean
theorem zero_add : (n : MyNat) -> add .zero n = n := by ...
```

- `:` 左邊是名字，右邊是「要證明的命題（型別）」。
- `:=` 後面必須給出一個「這個型別的值（證明）」。
- `by ...` 只是進入 tactic 模式去構造這個值。

當 Lean（kernel + elaborator/typechecker）確認「你給的證明項，的確具有你宣告的那個型別」時，就代表：

1. 這個命題有一個合法證明物件（在該型別系統/公理下可構造）；
2. 證明的每一步都被形式規則檢過，不是口頭說服；
3. 因此定理成立（QED）。

所以「`rfl` 過了」不是因為看起來像，而是因為兩邊在 Lean 的定義展開/計算規則下是**定義上相等（definitional equality）**，型別檢查器可機械地確認。`simp`/`rw`/`induction` 也是一樣：它們產生的證明項若型別不對，Lean 會直接報錯，不會放水。

## 一個很重要的對照：`and_swap`

```lean
theorem and_swap (P Q : Prop) (h : P ∧ Q) : Q ∧ P := by
  exact ⟨h.right, h.left⟩
```

這個證明「完畢」的原因很直觀也很形式化：要給出 `Q ∧ P` 的證據，只要給出 `Q` 的證據和 `P` 的證據；而它們正好就在 `h` 裡面。把它們組起來，型別就對了＝證明完成。

## 用 AI 學 Lean 的方法（我這次用的）

- 先請 AI 給一個最小目標：不要 import Mathlib，先做 `Nat` 加法與 3~5 個定理。
- 要求 AI 同時給「tactic 證明」與「為什麼這步合法」的解釋（對應到定義/歸納假設/型別）。
- 每個定理都問一句：「這一步如果錯了，Lean 會卡在哪裡？」用來確認是型別被檢查，而不是文字敘述。
- 參考來源（學習用）：Lean 官方 tutorial 的 Nat/induction 範例、Mathematics in Lean、Theorem Proving in Lean、Glimpse of Lean、NUS minicourse 等。

## 限制

- 本機未安裝 Lean toolchain，這份 `Minilib.lean` 尚未在本機用 `lean`/`lake` 實際編譯過；但證明結構採用 Lean 4 標準教學寫法（歸納定義 + `rfl`/`simp`/`induction`）。
