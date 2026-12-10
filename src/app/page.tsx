import Link from 'next/link';
import { navItems } from '../components/navigation';

export default function DashboardPage() {
  return (
    <div className="container-fluid text-light py-2">
      <div className="mb-4">
        <div className="text-secondary small mb-2">ADMINISTRACE SERVERU</div>
        <h1 className="h2 fw-bold mb-2">Dashboard</h1>
        <p className="text-secondary mb-0">Rychlý přehled FiveM serveru a administrace.</p>
      </div>
      <div className="row g-3 mb-4">
        {[
          { title: 'Hráči online', value: '42', detail: 'z 128 slotů', icon: 'bi-people' },
          { title: 'Aktivní reporty', value: '7', detail: '3 čekají na odpověď', icon: 'bi-flag' },
          { title: 'Připojení administrátoři', value: '4', detail: 'z 12 celkem', icon: 'bi-shield-check' },
          { title: 'Stav serveru', value: 'Online', detail: 'Všechny systémy běží', icon: 'bi-hdd-network' },
        ].map((stat) => <div className="col-12 col-sm-6 col-xl-3" key={stat.title}><div className="card bg-black border-secondary h-100"><div className="card-body"><div className="d-flex justify-content-between"><span className="text-secondary small">{stat.title}</span><i className={`bi ${stat.icon} text-primary`} aria-hidden="true" /></div><div className="fs-3 fw-bold mt-3">{stat.value}</div><div className="text-secondary small mt-1">{stat.detail}</div></div></div></div>)}
      </div>
      <div className="row g-3">
        <section className="col-12 col-xl-7"><div className="card bg-black border-secondary h-100"><div className="card-header bg-transparent border-secondary py-3"><h2 className="h5 mb-0">Nedávná aktivita</h2></div><div className="list-group list-group-flush">
          {[
            ['bi-person-plus', 'Nový hráč se připojil', 'Před 2 minutami'],
            ['bi-chat-dots', 'Nový report čeká na vyřízení', 'Před 12 minutami'],
            ['bi-car-front', 'Upraven záznam vozidla', 'Před 28 minutami'],
            ['bi-shield-check', 'Administrátor se přihlásil', 'Před 43 minutami'],
          ].map(([icon, title, time]) => <div className="list-group-item bg-black text-light border-secondary d-flex align-items-center gap-3 py-3" key={title}><i className={`bi ${icon} text-primary fs-5`} aria-hidden="true" /><div className="flex-grow-1">{title}<div className="text-secondary small mt-1">{time}</div></div><i className="bi bi-chevron-right text-secondary" aria-hidden="true" /></div>)}
        </div></div></section>
        <section className="col-12 col-xl-5"><div className="card bg-black border-secondary h-100"><div className="card-header bg-transparent border-secondary py-3"><h2 className="h5 mb-0">Rychlý přístup</h2></div><div className="card-body"><div className="row g-2">
          {navItems.slice(1, 7).map((item) => <div className="col-6" key={item.href}><Link href={item.href} className="btn btn-outline-secondary w-100 text-start"><i className={`bi ${item.icon} me-2 text-primary`} aria-hidden="true" />{item.label}</Link></div>)}
        </div></div></div></section>
      </div>
    </div>
  );
}
