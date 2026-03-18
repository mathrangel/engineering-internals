const RESET   = '\x1b[0m'
const BOLD    = '\x1b[1m'
const DIM     = '\x1b[2m'
const CYAN    = '\x1b[36m'
const YELLOW  = '\x1b[33m'
const GREEN   = '\x1b[32m'
const MAGENTA = '\x1b[35m'

/**
 * Pads a string on the right with dots up to a fixed width.
 *
 * @param {string} str
 * @param {number} width
 */
function dotPad(str, width) {
  const dots = '.'.repeat(Math.max(1, width - str.length))
  return `${str}${DIM}${dots}${RESET}`
}

/**
 * Benchmarks a function by measuring its average execution time and iteration count.
 *
 * @param {string}                              label - Descriptive label (e.g. "sorted → binary search")
 * @param {function({iterations: number}): void} fn   - Function to benchmark. Must increment counter.iterations.
 * @param {number}                              [runs=5] - Number of runs to average over
 */
function bench(label, fn, runs = 5) {
  const times  = []
  const counts = []

  for (let i = 0; i < runs; i++) {
    const counter = { iterations: 0 }
    const start   = performance.now()
    fn(counter)
    times.push(performance.now() - start)
    counts.push(counter.iterations)
  }

  const avgMs    = times.reduce((a, b) => a + b, 0) / runs
  const avgSec   = (avgMs / 1000).toFixed(6)
  const avgCount = Math.round(counts.reduce((a, b) => a + b, 0) / runs)

  console.log(`\n  ${BOLD}${CYAN}${label}${RESET}`)
  console.log(`  ${dotPad('avg time', 20)} ${GREEN}${avgSec}s${RESET}`)
  console.log(`  ${dotPad('avg iterations', 20)} ${GREEN}${avgCount.toLocaleString()}${RESET}`)
  console.log(`  ${dotPad('runs', 20)} ${DIM}${runs}${RESET}`)
}

/**
 * Prints a section header to visually separate groups of benchmarks.
 *
 * @param {string} title - Section title (e.g. "O(n log n) — merge sort")
 */
function section(title) {
  const bar = '═'.repeat(52)
  console.log(`\n${BOLD}${MAGENTA}${bar}`)
  console.log(`  ${title.toUpperCase()}`)
  console.log(`${bar}${RESET}`)
}

module.exports = { bench, section }
