'use client'

import { useEffect, useState } from 'react'
import { Doctor } from '@/types/doctor'

export default function BookPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [form, setForm] = useState({
    patient: '',
    doctorId: '',
    date: '',
    time: '',
  })

  useEffect(() => {
    const data = localStorage.getItem('doctors')
    if (data) setDoctors(JSON.parse(data))
  }, [])

  const book = () => {
    const old = JSON.parse(localStorage.getItem('appointments') || '[]')
    localStorage.setItem(
      'appointments',
      JSON.stringify([...old, form])
    )
    alert('Appointment Booked')
  }

  return (
    <main className="p-10 max-w-xl mx-auto space-y-4">
      <label htmlFor="patient-input" className="block text-sm font-medium">
        Patient Name
      </label>
      <input
        id="patient-input"
        placeholder="Patient Name"
        className="border p-3 w-full"
        onChange={(e) => setForm({ ...form, patient: e.target.value })}
      />

      <label htmlFor="doctor-select" className="block text-sm font-medium">
        Select Doctor
      </label>
      <select
        id="doctor-select"
        className="border p-3 w-full"
        onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
      >
        <option>Select Doctor</option>
        {doctors.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>

      <label htmlFor="date-input" className="block text-sm font-medium">
        Appointment Date
      </label>
      <input
        id="date-input"
        type="date"
        className="border p-3 w-full"
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <label htmlFor="time-input" className="block text-sm font-medium">
        Appointment Time
      </label>
      <input
        id="time-input"
        type="time"
        className="border p-3 w-full"
        onChange={(e) => setForm({ ...form, time: e.target.value })}
      />

      <button onClick={book} className="bg-blue-700 text-white p-3 w-full">
        Book Appointment
      </button>
    </main>
  )
}