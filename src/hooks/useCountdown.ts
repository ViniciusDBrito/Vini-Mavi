import { useEffect, useState } from 'react'

export interface RelationshipDuration {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

const zeroDuration: RelationshipDuration = {
  years: 0,
  months: 0,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
}

function getDuration(startDate: Date, now: Date): RelationshipDuration {
  if (now.getTime() < startDate.getTime()) return zeroDuration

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

  const lastAnniversary = new Date(startDate)
  lastAnniversary.setFullYear(startDate.getFullYear() + years)
  lastAnniversary.setMonth(startDate.getMonth() + months)
  lastAnniversary.setDate(startDate.getDate() + days)
  let remainingSeconds = Math.floor((now.getTime() - lastAnniversary.getTime()) / 1000)
  const hours = Math.floor(remainingSeconds / 3600)
  remainingSeconds -= hours * 3600
  const minutes = Math.floor(remainingSeconds / 60)
  const seconds = remainingSeconds - minutes * 60

  return { years, months, days, hours, minutes, seconds }
}

export function useCountdown(startDate: string, refreshIntervalMs = 60_000): RelationshipDuration {
  const [duration, setDuration] = useState(() => getDuration(new Date(startDate), new Date()))

  useEffect(() => {
    const update = () => setDuration(getDuration(new Date(startDate), new Date()))
    const intervalId = window.setInterval(update, refreshIntervalMs)
    return () => window.clearInterval(intervalId)
  }, [refreshIntervalMs, startDate])

  return duration
}
