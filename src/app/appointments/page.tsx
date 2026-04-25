'use client'

import { useEffect, useState } from 'react'

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([])

  useEffect(() => {
    const data = localStorage.getItem('appointments')
    if (data) setAppointments(JSON.parse(data))
  }, [])

  return (
    <main className="p-10">
      <h1 className="text-3xl mb-6">Appointments</h1>

      {appointments.map((a, i) => (
        <div key={i} className="border p-4 mb-4">
          <p>Patient: {a.patient}</p>
          <p>Date: {a.date}</p>
          <p>Time: {a.time}</p>
        </div>
      ))}
    </main>
  )
}