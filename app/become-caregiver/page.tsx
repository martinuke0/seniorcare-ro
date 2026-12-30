export default function BecomeCaregiver() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm">
        <h1 className="text-3xl font-bold mb-4">Devino îngrijitor</h1>
        <p className="text-gray-600 mb-6">
          Există cerere mare pentru îngrijitori de încredere. Creează-ți profilul, stabilește tarifele și primește clienți din zona ta.
        </p>
        <ul className="list-disc pl-5 space-y-2 mb-8 text-gray-700">
          <li>Profil verificat</li>
          <li>Program flexibil</li>
          <li>Plăți securizate</li>
          <li>Recenzii care îți cresc reputația</li>
        </ul>
        <a href="mailto:hello@seniorcare.ro?subject=Devino îngrijitor" className="inline-block bg-secondary text-white px-8 py-4 rounded-lg font-semibold">
          Aplică acum
        </a>
      </div>
    </div>
  );
}