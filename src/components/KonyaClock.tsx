import { useEffect, useState } from 'react'

/** The real local time in Konya (Türkiye). Rendered only after mount, so server and client never disagree. */
export function KonyaClock({ city }: { city: string }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    let format: Intl.DateTimeFormat
    try {
      format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    } catch {
      return // very old browser without time-zone data: show nothing rather than a wrong hour
    }
    const tick = () => setTime(format.format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])

  if (!time) return null
  return (
    <span className="flex items-center gap-1.5 border-s border-white/25 ps-2.5">
      {city}
      <bdi dir="ltr" className="text-acid">
        {time}
      </bdi>
    </span>
  )
}
