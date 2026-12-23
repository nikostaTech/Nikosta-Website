"use client"

import { useEffect, useState } from "react"

/** Our weekday hours (9 am to 6 pm in India) converted to the visitor's own time zone. */
export function OfficeHours() {
  const [local, setLocal] = useState<string>()

  useEffect(() => {
    const day = new Date()
    const at = (hour: number, minute: number) => {
      const d = new Date(Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), hour, minute))
      return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(d)
    }
    if (day.getTimezoneOffset() !== -330) setLocal(`${at(3, 30)} to ${at(12, 30)}`)
  }, [])

  return (
    <>
      Our office hours are 9 am to 6 pm in India, Monday to Friday
      {local ? `, which is ${local} where you are.` : "."}
    </>
  )
}
