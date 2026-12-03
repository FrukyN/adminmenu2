import { notFound } from 'next/navigation';
import { navItems } from '../components/navigation';

const descriptions: Record<string, string> = {
  hraci: 'Přehled hráčů, jejich postav a aktuálního připojení.',
  bany: 'Evidence aktivních i ukončených zákazů přístupu.',
  vozidla: 'Správa vozidel uložených v databázi serveru.',
  frakce: 'Přehled frakcí, jejich členů a oprávnění.',
  ekonomika: 'Kontrola hotovosti, bankovních účtů a transakcí.',
  whitelist: 'Posuzování žádostí o přístup na server.',
  reporty: 'Hráčské reporty čekající na vyřízení i uzavřené případy.',
  chat: 'Provozní přehled serverového chatu.',
  logy: 'Události zaznamenané herním serverem.',
  'databaze-addon': 'Přehled rozšíření a jejich stavu na serveru.',
  nastaveni: 'Základní konfigurace a provozní nastavení serveru.',
  'sprava-adminu': 'Správa administrátorských účtů a jejich rolí.',
  'admin-log': 'Historie zásahů administrátorského týmu.',
};

export function generateStaticParams() {
  return navItems.filter((item) => item.href !== '/').map((item) => ({ section: item.href.slice(1) }));
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const item = navItems.find((entry) => entry.href === `/${section}`);
  if (!item) notFound();

  return (
    <div className="container-fluid text-light py-2">
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
        <div>
          <div className="text-secondary small mb-2">ADMINISTRACE SERVERU / {item.label.toLocaleUpperCase('cs')}</div>
          <h1 className="h2 fw-bold mb-2">{item.label}</h1>
          <p className="text-secondary mb-0">{descriptions[section] ?? 'Přehled a správa serveru.'}</p>
        </div>
        <button className="btn btn-primary" type="button"><i className="bi bi-plus-lg me-2" aria-hidden="true" />Přidat záznam</button>
      </div>

      <div className="row g-3 mb-4">
        {[
          { title: 'Celkem záznamů', value: '128', icon: 'bi-collection' },
          { title: 'Vyžaduje pozornost', value: '7', icon: 'bi-bell' },
          { title: 'Aktualizováno dnes', value: '24', icon: 'bi-arrow-repeat' },
        ].map((stat) => (
          <div className="col-12 col-md-4" key={stat.title}>
            <div className="card bg-black border-secondary h-100"><div className="card-body d-flex justify-content-between align-items-center">
              <div><div className="text-secondary small">{stat.title}</div><div className="fs-3 fw-bold mt-1">{stat.value}</div></div>
              <i className={`bi ${stat.icon} fs-3 text-primary`} aria-hidden="true" />
            </div></div>
          </div>
        ))}
      </div>

      <section className="card bg-black border-secondary">
        <div className="card-header bg-transparent border-secondary d-flex justify-content-between align-items-center py-3">
          <h2 className="h5 mb-0">Poslední záznamy</h2><button className="btn btn-sm btn-outline-light" type="button">Exportovat</button>
        </div>
        <div className="table-responsive">
          <table className="table table-dark table-hover mb-0 align-middle">
            <thead><tr><th scope="col">Název</th><th scope="col">Vytvořil</th><th scope="col">Datum</th><th scope="col">Stav</th><th scope="col"><span className="visually-hidden">Akce</span></th></tr></thead>
            <tbody>{[
              ['Přehled serveru', 'Admin Name', 'Dnes, 14:32', 'Aktivní'],
              ['Aktualizace záznamu', 'Moderátor', 'Dnes, 13:08', 'Dokončeno'],
              ['Nový záznam', 'Admin Name', 'Včera, 21:46', 'Čeká na kontrolu'],
              ['Změna nastavení', 'Superadmin', 'Včera, 18:20', 'Dokončeno'],
            ].map(([name, author, date, status]) => (
              <tr key={`${name}-${date}`}><td className="fw-semibold">{name}</td><td className="text-secondary">{author}</td><td className="text-secondary">{date}</td><td><span className={`badge ${status === 'Aktivní' ? 'text-bg-success' : status === 'Dokončeno' ? 'text-bg-primary' : 'text-bg-warning'}`}>{status}</span></td><td className="text-end"><button className="btn btn-sm btn-outline-secondary" type="button" aria-label={`Zobrazit: ${name}`}><i className="bi bi-arrow-up-right" aria-hidden="true" /></button></td></tr>
            ))}</tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
