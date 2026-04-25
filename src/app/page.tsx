'use client'

import { useEffect, useState } from 'react'
import { Doctor } from '@/types/doctor'
import { defaultDoctors } from '@/data/defaultDoctors'

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([])

  useEffect(() => {
    const data = localStorage.getItem('doctors')
    if (data) setDoctors(JSON.parse(data))
    else {
      setDoctors(defaultDoctors)
      localStorage.setItem('doctors', JSON.stringify(defaultDoctors))
    }
  }, [])

  return (
    <main className="p-10 grid grid-cols-3 gap-6">
      {doctors.map((d) => (
        <div key={d.id} className="border p-4 rounded shadow">
          <img src={d.image} className="h-40 w-full object-cover rounded" />
          <h2 className="text-xl font-bold mt-2">{d.name}</h2>
          <p>{d.specialization}</p>
        </div>
      ))}
    </main>
  )
}