export default function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-text-primary mb-6">
        Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Vize & Motto</h2>
          <p className="text-text-secondary">Vaše osobní vize se zobrazí zde</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Dnešní úkoly</h2>
          <p className="text-text-secondary">0 úkolů na dnes</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Nadcházející termíny</h2>
          <p className="text-text-secondary">Žádné nadcházející termíny</p>
        </div>
      </div>
    </div>
  );
}
