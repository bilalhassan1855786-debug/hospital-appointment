'use client'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-4 flex gap-6">
      <Link href="/">Home</Link>
      <Link href="/book">Book Appointment</Link>
      <Link href="/appointments">Appointments</Link>
      <Link href="/admin">Admin</Link>
    </nav>
  )
}
