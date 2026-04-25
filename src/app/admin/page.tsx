'use client'

import { useState } from 'react'

export default function AdminPage() {
  const [form, setForm] = useState({
    name: '',
    specialization: '',
    qualification: '',
    treatments: '',
    workingDays: '',
    timing: '',
    image: '',
  })

  const addDoctor = () => {
    const old = JSON.parse(localStorage.getItem('doctors') || '[]')

    const newDoctor = {
      id: Date.now().toString(),
      name: form.name,
      specialization: form.specialization,
      qualification: form.qualification,
      treatments: form.treatments.split(','),
      workingDays: form.workingDays.split(','),
      timing: form.timing,
      image: form.image,
    }

    localStorage.setItem(
      'doctors',
      JSON.stringify([...old, newDoctor])
    )

    alert('Doctor Added')
  }

  return (
    <main className="p-10 max-w-xl mx-auto space-y-3">
      <input placeholder="Name" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,name:e.target.value})} />

      <input placeholder="Specialization" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,specialization:e.target.value})} />

      <input placeholder="Qualification" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,qualification:e.target.value})} />

      <input placeholder="Treatments (comma separated)" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,treatments:e.target.value})} />

      <input placeholder="Working Days (Mon,Tue...)" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,workingDays:e.target.value})} />

      <input placeholder="Timing" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,timing:e.target.value})} />

      <input placeholder="/doctors/doc3.jpg" className="border p-3 w-full"
        onChange={(e)=>setForm({...form,image:e.target.value})} />

      <button onClick={addDoctor}
        className="bg-black text-white p-3 w-full">
        Add Doctor
      </button>
    </main>
  )
}