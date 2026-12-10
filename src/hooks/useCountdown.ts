import { useEffect, useState } from 'react'

export interface RelationshipDuration {
  years: number
  months: number
  days: number
}

function getDuration(startDate: Date, now: Date): RelationshipDuration {
  if (now.getTime() < startDate.getTime()) return { years: 0, months: 0, days: 0 }

  let years = now.getFullYear() - startDate.getFullYear()
  let months = now.getMonth() - startDate.getMonth()
  let days = now.getDate() - startDate.getDate()

  if (days < 0) {
    months -= 1
    const previousMonth = new Date(now.getFullYear(), now.getMonth(), 0)
    days += previousMonth.getDate()
  }
  if (months < 0) {
    years -= 1
    months += 12
  }

  return { years, months, days }
}

export function useCountdown(startDate: string): RelationshipDuration {
  const [duration, setDuration] = useState(() => getDuration(new Date(startDate), new Date()))

  useEffect(() => {
    const update = () => setDuration(getDuration(new Date(startDate), new Date()))
    const intervalId = window.setInterval(update, 60_000)
    return () => window.clearInterval(intervalId)
  }, [startDate])

  return duration
}
