'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Doctor } from '@/types/doctor'
import { defaultDoctors } from '@/data/defaultDoctors'

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([])

  useEffect(() => {
    const data = localStorage.getItem('doctors')

    if (data) {
      const parsed = JSON.parse(data)

      const safeDoctors = parsed.map((d: any) => ({
        id: d.id,
        name: d.name,
        specialization: d.specialization || '',
        qualification: d.qualification || 'N/A',
        treatments: d.treatments || [],
        workingDays: d.workingDays || [],
        timing: d.timing || 'N/A',
        image: d.image || '/doctors/default.jpg',
      }))

      setDoctors(safeDoctors)
      localStorage.setItem('doctors', JSON.stringify(safeDoctors))
    } else {
      setDoctors(defaultDoctors)
      localStorage.setItem('doctors', JSON.stringify(defaultDoctors))
    }
  }, [])

  return (
    <main className="p-10">
      {/* ✅ Clinic Name */}
      <h1 className="text-4xl font-bold text-center mb-10">
        PrimeCare Health Center
      </h1>

      <div className="grid grid-cols-2 gap-8">
        {doctors.map((d) => (
          <div key={d.id} className="border p-6 rounded-xl shadow bg-white text-center">
            <img
              src={d.image}
              alt={`Doctor ${d.name}`}
              className="h-70 w-f70 object-cover rounded mb-4"
            />

            <h2 className="text-2xl font-bold">{d.name}</h2>
            <p className="text-blue-700 font-semibold">{d.specialization}</p>
            <p className="text-sm">{d.qualification}</p>

            <div className="mt-3 text-left">
              <p className="font-semibold">Treatments:</p>
              <ul className="list-disc ml-6 text-sm">
                {d.treatments.map((t: string, i: number) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>

            <p className="mt-3">
              <strong>Days:</strong> {d.workingDays.join(', ')}
            </p>
            <p>
              <strong>Time:</strong> {d.timing}
            </p>

            <Link
              href={`/doctors/${d.id}`}
              className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </main>
  )
}