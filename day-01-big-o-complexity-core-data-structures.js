const { bench, section } = require('./utils/bench')

// ─── Datasets ────────────────────────────────────────────────────────────────

const SIZE        = 10000000
const SORT_SIZE   = 10000
const QUAD_SIZE   = 5000

const sorted      = Array.from({ length: SIZE }, (_, i) => i)
const reversed    = Array.from({ length: SIZE }, (_, i) => SIZE - i)
const random      = Array.from({ length: SIZE }, () => Math.floor(Math.random() * SIZE))
const allSame     = Array.from({ length: SIZE }, () => 42)
const nearlySorted = Array.from({ length: SIZE }, (_, i) => i)

nearlySorted.forEach((_, i) => {
  if (Math.random() < 0.01) {
    const j = Math.floor(Math.random() * nearlySorted.length)
    ;[nearlySorted[i], nearlySorted[j]] = [nearlySorted[j], nearlySorted[i]]
  }
})

// ─── O(1) — Constant ─────────────────────────────────────────────────────────

/**
 * O(1) — Constant Complexity
 *
 * The operation always takes the same amount of time, regardless of input size.
 * Like knowing exactly where something is stored and going straight to it.
 *
 * @bestCase  Always 1 operation — order and size of input are irrelevant.
 * @worstCase Always 1 operation — it never changes.
 * @bestUsed  Caching (Redis/in-memory), session lookups by token, feature flag
 *            checks, config values, and any scenario where you pre-index data
 *            into a Map/Object to avoid repeated searching.
 *
 * @param {Map<string, any>}      map     - A pre-built hash map for O(1) lookup
 * @param {string}                id      - The key to look up
 * @param {{ iterations: number}} counter
 */
function complexityConstant(map, id, counter) {
  counter.iterations++
  return map.get(id)
}

// ─── O(log n) — Logarithmic ──────────────────────────────────────────────────

/**
 * O(log n) — Logarithmic Complexity
 *
 * Each step eliminates half of the remaining possibilities.
 * Like searching a phone book: open the middle, discard the half where
 * the name can't be, and repeat.
 *
 * @bestCase  Target is at the midpoint — found in 1 step.
 * @worstCase Target is at the boundary or not found — takes ~log₂(n) steps.
 * @bestUsed  Searching sorted arrays, autocomplete suggestions, database index
 *            lookups (B-trees), finding a value in a sorted pagination list,
 *            and any search over already-ordered data.
 *
 * @param {number[]}              list    - A sorted array
 * @param {number}                target  - The value to find
 * @param {{ iterations: number}} counter
 */
function complexityLogarithm(list, target, counter) {
  let low  = 0
  let high = list.length - 1

  while (low <= high) {
    counter.iterations++
    const mid = Math.floor((low + high) / 2)
    if (list[mid] === target) return mid
    if (list[mid] < target)   low  = mid + 1
    else                      high = mid - 1
  }

  return -1
}

// ─── O(n) — Linear ───────────────────────────────────────────────────────────

/**
 * O(n) — Linear Complexity
 *
 * Time grows proportionally to the number of items.
 * If 1 item takes 1ms, 100 items take ~100ms.
 * Like reading a book page by page.
 *
 * @bestCase  Target found at index 0 (early-exit loops) — 1 iteration.
 * @worstCase Must visit every element — n iterations.
 * @bestUsed  Summing a cart total, filtering a list of results, transforming
 *            API response arrays (map/filter/reduce), reading a file line by
 *            line, and any operation that must touch every item once.
 *
 * @param {number[]}              items
 * @param {{ iterations: number}} counter
 */
function complexityLinear(items, counter) {
  return items.reduce((acc, val) => {
    counter.iterations++
    return acc + val
  }, 0)
}

// ─── O(n log n) — Linearithmic ───────────────────────────────────────────────

/**
 * O(n log n) — Linearithmic Complexity
 *
 * A mix: you traverse the list (n) and for each item perform a logarithmic
 * operation (log n). The gold standard for efficient sorting algorithms
 * like Merge Sort and Quick Sort.
 *
 * @bestCase  Already sorted input reduces comparisons slightly, but split/merge
 *            still happen — same asymptotic cost.
 * @worstCase Random or reverse-sorted input maximises comparisons at merge step.
 * @bestUsed  Sorting data before rendering a table, ranking search results,
 *            sorting products by price/rating, preparing data for binary search,
 *            and anywhere Array.sort() is called under the hood.
 *
 * @param {number[]}              list
 * @param {{ iterations: number}} counter
 */
function complexityLinearithmic(list, counter) {
  const arr = [...list]
  if (arr.length <= 1) return arr

  const mid   = Math.floor(arr.length / 2)
  const left  = complexityLinearithmic(arr.slice(0, mid), counter)
  const right = complexityLinearithmic(arr.slice(mid),    counter)

  const result = []
  let i = 0, j = 0

  while (i < left.length && j < right.length) {
    counter.iterations++
    if (left[i] <= right[j]) result.push(left[i++])
    else                     result.push(right[j++])
  }

  return result.concat(left.slice(i)).concat(right.slice(j))
}

// ─── O(n²) — Quadratic ───────────────────────────────────────────────────────

/**
 * O(n²) — Quadratic Complexity
 *
 * For every item in your list, you iterate the entire list again.
 * Doubling the input size quadruples the time.
 *
 * @bestCase  Duplicate found at the very first pair — returns after 1 iteration.
 * @worstCase No duplicates exist — must compare every pair: n*(n-1)/2 iterations.
 * @bestUsed  Comparing all pairs in a small dataset, bubble sort on tiny lists,
 *            collision detection in a small game. Acceptable only when n is
 *            guaranteed to be small (< ~1000).
 *
 * @param {any[]}                 arr
 * @param {{ iterations: number}} counter
 */
function complexityQuadratic(arr, counter) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      counter.iterations++
      if (arr[i] === arr[j]) return true
    }
  }
  return false
}

// ─── O(2^n) — Exponential ────────────────────────────────────────────────────

/**
 * O(2^n) — Exponential Complexity
 *
 * Time doubles with every additional input element.
 * Tries every possible combination — impractical for large inputs.
 *
 * @bestCase  Always generates all 2^n subsets — no early exit.
 * @worstCase Same as best case: always 2^n - 1 iterations.
 * @bestUsed  Generating all feature flag combinations for A/B testing, power
 *            set generation, brute-force solving small constraint puzzles, and
 *            exploring all possible states in a decision tree with few options.
 *
 * @param {number[]}              arr
 * @param {{ iterations: number}} counter
 * @returns   {number[][]}        All possible subsets
 */
function complexityExponential(arr, counter) {
  const result = [[]]

  for (const item of arr) {
    const len = result.length
    for (let i = 0; i < len; i++) {
      counter.iterations++
      result.push([...result[i], item])
    }
  }

  return result
}

// ─── O(n!) — Factorial ───────────────────────────────────────────────────────

/**
 * O(n!) — Factorial Complexity
 *
 * Generates all possible permutations of the input.
 * Time explodes catastrophically — 10 items means 3,628,800 permutations.
 *
 * @bestCase  Always generates all n! permutations — no early exit.
 * @worstCase Same as best case: always n! permutations.
 * @bestUsed  Generating all possible orderings of a very small set — seating
 *            arrangements, task scheduling with hard constraints, anagram
 *            generation, or solving the Travelling Salesman Problem on tiny
 *            graphs (n ≤ 10).
 *
 * @param {any[]}                 arr
 * @param {{ iterations: number}} counter
 * @returns   {any[][]}           All possible permutations
 */
function complexityFactorial(arr, counter) {
  if (arr.length <= 1) return [arr]

  const result = []

  for (let i = 0; i < arr.length; i++) {
    counter.iterations++
    const rest  = [...arr.slice(0, i), ...arr.slice(i + 1)]
    const perms = complexityFactorial(rest, counter)
    for (const perm of perms) result.push([arr[i], ...perm])
  }

  return result
}

// ─── Benchmarks ──────────────────────────────────────────────────────────────

const userMap = new Map(sorted.map(i => [String(i), { name: `user_${i}` }]))

section("O(1) — constant | map access (order irrelevant)")
bench("sorted    → map.get()", (c) => complexityConstant(userMap, "999999", c))
bench("random    → map.get()", (c) => complexityConstant(userMap, "500000", c))

section("O(log n) — logarithmic | binary search")
bench("sorted    → target at end",      (c) => complexityLogarithm(sorted,   SIZE - 1,   c))
bench("sorted    → target at middle",   (c) => complexityLogarithm(sorted,   SIZE / 2,   c))
bench("reversed  → target (not found)", (c) => complexityLogarithm(reversed, SIZE - 1,   c))

section("O(n) — linear | sum all items")
bench("sorted       → sum", (c) => complexityLinear(sorted,       c))
bench("reversed     → sum", (c) => complexityLinear(reversed,     c))
bench("random       → sum", (c) => complexityLinear(random,       c))
bench("all same     → sum", (c) => complexityLinear(allSame,      c))

section("O(n log n) — linearithmic | merge sort")
bench("sorted        → merge sort", (c) => complexityLinearithmic(sorted.slice(0, SORT_SIZE),       c), 3)
bench("reversed      → merge sort", (c) => complexityLinearithmic(reversed.slice(0, SORT_SIZE),     c), 3)
bench("random        → merge sort", (c) => complexityLinearithmic(random.slice(0, SORT_SIZE),       c), 3)
bench("nearly sorted → merge sort", (c) => complexityLinearithmic(nearlySorted.slice(0, SORT_SIZE), c), 3)

section("O(n²) — quadratic | find duplicates")
bench("sorted   → no duplicates (worst)", (c) => complexityQuadratic(sorted.slice(0, QUAD_SIZE),  c), 3)
bench("all same → first pair (best)",     (c) => complexityQuadratic(allSame.slice(0, QUAD_SIZE), c), 3)
bench("random   → may find early",        (c) => complexityQuadratic(random.slice(0, QUAD_SIZE),  c), 3)

section("O(2^n) — exponential | all subsets")
bench("any list → 20 items", (c) => complexityExponential(sorted.slice(0, 20), c))

section("O(n!) — factorial | all permutations")
bench("any list → 8 items",  (c) => complexityFactorial(sorted.slice(0, 8),   c))
