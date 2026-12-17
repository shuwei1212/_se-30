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
  | .zero => by rfl
  | .succ n =>
      -- goal (after unfolding add): succ (add .zero n) = succ n
      -- IH: zero_add n : add .zero n = n
      congrArg MyNat.succ (zero_add n)

-- 4) (succ n) + m = succ (n + m) : induction on m
theorem succ_add (n : MyNat) : (m : MyNat) -> add (.succ n) m = .succ (add n m)
  | .zero => by rfl
  | .succ m =>
      -- goal: succ (add (.succ n) m) = succ (succ (add n m))
      congrArg MyNat.succ (succ_add n m)

-- 5) commutativity: n + m = m + n : induction on m
theorem add_comm (n : MyNat) : (m : MyNat) -> add n m = add m n
  | .zero =>
      -- goal: add n .zero = add .zero n  i.e. n = add .zero n
      (zero_add n).symm
  | .succ m =>
      -- goal: succ (add n m) = add (.succ m) n
      -- ih  : add n m = add m n
      -- succ_add m n : add (.succ m) n = succ (add m n)
      Eq.trans (congrArg MyNat.succ (add_comm n m)) (succ_add m n).symm

end MyNat

-- Logic example: a proof is a value (Curry-Howard)
theorem and_swap (P Q : Prop) (h : P ∧ Q) : Q ∧ P := by
  exact ⟨h.right, h.left⟩

-- the same proof written as an explicit term
def and_swap_term (P Q : Prop) (h : P ∧ Q) : Q ∧ P :=
  ⟨h.2, h.1⟩

#check MyNat.add_comm
#check and_swap
