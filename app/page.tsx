import Link from "next/link";
import { Heart, Users, Shield, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-gray-900">SeniorCare RO</span>
          </div>
          <nav className="flex gap-6">
            <Link href="#how" className="text-gray-600 hover:text-primary">Cum funcționează</Link>
            <Link href="/login" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-sky-600">Intră în cont</Link>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-sky-50 to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Îngrijire de încredere pentru seniorii tăi
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            În România există ~3.9 milioane de persoane peste 65 de ani, dar doar ~35.000 de locuri în cămine. 
            Noi conectăm familiile cu îngrijitori verificați pentru îngrijire la domiciliu.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/request" className="px-8 py-4 bg-primary text-white text-lg rounded-lg hover:bg-sky-600 font-semibold">
              Caută îngrijitor
            </Link>
            <Link href="/become-caregiver" className="px-8 py-4 bg-white text-primary border-2 border-primary text-lg rounded-lg hover:bg-sky-50 font-semibold">
              Devino îngrijitor
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <Users className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-3xl font-bold">1.3M+</h3>
            <p className="text-gray-600">Seniori care locuiesc singuri</p>
          </div>
          <div>
            <Shield className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h3 className="text-3xl font-bold">Verificați</h3>
            <p className="text-gray-600">Îngrijitori cu background check</p>
          </div>
          <div>
            <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="text-3xl font-bold">Rapid</h3>
            <p className="text-gray-600">Găsește ajutor în 24-48h</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>© 2026 SeniorCare RO. Construit pentru a rezolva o problemă reală din România.</p>
        </div>
      </footer>
    </div>
  );
}