/**
 * Moving background in the theme's cut-crystal language: shards drifting, small diamonds catching the light,
 * and thin streaks travelling past. Transform and opacity only; still on weak devices and reduced motion.
 */

// [left %, top %, size in vmin, tone, seconds, delay]
const SHARDS = [
  [6, 14, 9, 'violet', 26, -4],
  [38, 72, 6, 'electric', 31, -19],
  [57, 8, 5, 'violet', 23, -11],
  [83, 38, 11, 'electric', 34, -7],
  [19, 54, 4, 'acid', 21, -15],
  [92, 80, 7, 'violet', 28, -2],
  [47, 36, 3, 'electric', 19, -9],
] as const

// [left %, top %, size in px, seconds, delay]
const GEMS = [
  [11, 30, 7, 5, 0],
  [31, 11, 5, 6.5, -2],
  [49, 61, 6, 4.5, -3],
  [64, 24, 8, 5.5, -1],
  [76, 70, 5, 7, -4],
  [88, 18, 6, 6, -2.5],
  [96, 55, 4, 5, -3.5],
] as const

// [top %, seconds, delay]
const STREAKS = [
  [22, 11, -2],
  [58, 15, -9],
  [84, 13, -5],
] as const

export function Shards() {
  return (
    <div aria-hidden className="shards">
      {SHARDS.map(([x, y, s, tone, d, delay]) => (
        <i key={`s${x}`} className={`shard shard-${tone}`} style={{ left: `${x}%`, top: `${y}%`, width: `${s}vmin`, height: `${s * 1.6}vmin`, animationDuration: `${d}s`, animationDelay: `${delay}s` }} />
      ))}
      {GEMS.map(([x, y, s, d, delay]) => (
        <i key={`g${x}`} className="gem" style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDuration: `${d}s`, animationDelay: `${delay}s` }} />
      ))}
      {STREAKS.map(([y, d, delay]) => (
        <i key={`l${y}`} className="streak" style={{ top: `${y}%`, animationDuration: `${d}s`, animationDelay: `${delay}s` }} />
      ))}
    </div>
  )
}
