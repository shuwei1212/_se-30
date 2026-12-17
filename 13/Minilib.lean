-- Minilib.lean : a tiny self-contained "mini library" for learning Lean proofs
-- No imports. Everything is built from scratch.

inductive MyNat where
  | zero : MyNat
  | succ : MyNat -> MyNat
deriving Repr, DecidableEq

namespace MyNat

-- Addition: defined by recursion on the second argument.
def add : MyNat -> MyNat -> MyNat
  | n, .zero   => n
  | n, .succ m => .succ (add n m)

-- 1) n + 0 = n : true by definition (definitional equality)
theorem add_zero (n : MyNat) : add n .zero = n := by
  rfl

-- 2) n + succ m = succ (n + m) : true by definition
theorem add_succ (n m : MyNat) : add n (.succ m) = .succ (add n m) := by
  rfl

-- 3) 0 + n = n : needs induction on n
theorem zero_add : (n : MyNat) -> add .zero n = n
  | .zero => by
      rfl
  | .succ n => by
      -- goal: add zero (succ n) = succ n
      -- unfold def: add zero (succ n) = succ (add zero n)
      -- IH: add zero n = n
      simp [add, zero_add n]

-- 4) (succ n) + m = succ (n + m) : needs induction on m
theorem succ_add (n m : MyNat) : add (.succ n) m = .succ (add n m) := by
  induction m with
  | zero => rfl
  | succ m ih =>
      -- goal: add (succ n) (succ m) = succ (add n (succ m))
      simp [add, ih]

-- 5) commutativity: n + m = m + n : induction on m
theorem add_comm (n m : MyNat) : add n m = add m n := by
  induction m with
  | zero =>
      -- goal: add n zero = add zero n
      simp [add, zero_add n]
  | succ m ih =>
      -- goal: add n (succ m) = add (succ m) n
      simp [add, ih, succ_add m n]

-- sanity check (computed by Lean's evaluator)
#eval add (.succ (.succ .zero)) (.succ .zero)   -- succ (succ (succ zero))

end MyNat

-- Logic example: a proof is a value (Curry-Howard)
theorem and_swap (P Q : Prop) (h : P ∧ Q) : Q ∧ P := by
  exact ⟨h.right, h.left⟩

-- the same proof written as an explicit term
def and_swap_term (P Q : Prop) (h : P ∧ Q) : Q ∧ P :=
  ⟨h.2, h.1⟩
