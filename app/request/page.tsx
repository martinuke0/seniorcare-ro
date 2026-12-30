'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RequestPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
          <h2 className="text-2xl font-bold text-green-600 mb-4">Cererea a fost trimisă!</h2>
          <p className="mb-6">Îngrijitori din zona ta vor primi notificarea. Te contactăm în curând.</p>
          <Link href="/" className="text-primary hover:underline">Înapoi la homepage</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-6">Caută îngrijitor</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Oraș</label>
            <select className="w-full border rounded-lg px-4 py-3" required>
              <option>București</option>
              <option>Cluj-Napoca</option>
              <option>Timișoara</option>
              <option>Iași</option>
              <option>Brașov</option>
              <option>Altul</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Tip îngrijire</label>
            <select className="w-full border rounded-lg px-4 py-3" required>
              <option>Companie și ajutor zilnic</option>
              <option>Îngrijire medicală ușoară</option>
              <option>Nocturnă</option>
              <option>Ocazională</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Program preferat</label>
            <input type="text" placeholder="Ex: Luni-Vineri, 8:00-16:00" className="w-full border rounded-lg px-4 py-3" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Detalii suplimentare</label>
            <textarea rows={4} className="w-full border rounded-lg px-4 py-3" placeholder="Orice informație utilă..."></textarea>
          </div>
          <button type="submit" className="w-full bg-primary text-white py-4 rounded-lg font-semibold hover:bg-sky-600">
            Trimite cererea
          </button>
        </form>
      </div>
    </div>
  );
}