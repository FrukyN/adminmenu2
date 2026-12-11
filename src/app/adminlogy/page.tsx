export default function AdminLogPage() {
  return (
    <main>
      <section>
        <div className="tag js-whoami">Přihlášen jako: …</div>
        <h1>Admin Audit Log</h1>
        <p className="lead">Záznam každé administrátorské akce (kdo, co, kdy provedl).</p>

        <div className="panel">
          <div className="logs-feed">
            <div className="log-entry">
              <span className="log-time">12:16:50</span>
              <span className="badge badge-danger">AUDIT</span>
              <span className="log-text">
                Admin <strong>Karlos</strong> provedl <strong>Area Wipe</strong> v okruhu 150m
              </span>
            </div>
            <div className="log-entry">
              <span className="log-time">12:05:12</span>
              <span className="badge badge-danger">AUDIT</span>
              <span className="log-text">
                Admin <strong>David_Mod</strong> použil příkaz <strong>/revive</strong> na hráče{" "}
                <strong>Jan Novák [15]</strong>
              </span>
            </div>
            <div className="log-entry">
              <span className="log-time">11:42:00</span>
              <span className="badge badge-danger">AUDIT</span>
              <span className="log-text">
                Admin <strong>Karlos</strong> změnil skupinu hráče{" "}
                <strong>Martin Procházka [21]</strong> na <code>vip</code>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}