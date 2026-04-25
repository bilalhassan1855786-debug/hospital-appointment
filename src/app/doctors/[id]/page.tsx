'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Doctor } from '@/types/doctor'

export default function DoctorDetails() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState<Doctor | null>(null)

  useEffect(() => {
    const data = localStorage.getItem('doctors')
    if (data) {
      const doctors: Doctor[] = JSON.parse(data)
      const found = doctors.find((d) => d.id === id)
      if (found) setDoctor(found)
    }
  }, [id])

  if (!doctor) return <p className="p-10">Loading...</p>

  return (
    <main className="max-w-4xl mx-auto p-10">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-70 h-70 object-cover rounded-xl shadow mb-6"
      />

      <h1 className="text-4xl font-bold">{doctor.name}</h1>
      <p className="text-blue-600 text-xl font-semibold">
        {doctor.specialization}
      </p>

      <p className="mt-2 text-lg">
        <strong>Qualification:</strong> {doctor.qualification}
      </p>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">Treatments</h2>
        <ul className="list-disc ml-8 text-lg">
          {doctor.treatments.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 text-lg">
        <p>
          <strong>Working Days:</strong> {doctor.workingDays.join(', ')}
        </p>
        <p>
          <strong>Timing:</strong> {doctor.timing}
        </p>
      </div>
    </main>
  )
}