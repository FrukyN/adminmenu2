export default function AdminLogPage() {
  return (
    <main className="container py-4">
      <section>
        <div className="mb-2">
          <span className="badge bg-secondary js-whoami">
            Přihlášen jako: …
          </span>
        </div>

        <h1 className="display-5 fw-bold">Admin Audit Log</h1>
        <p className="lead text-muted mb-4">
          Záznam každé administrátorské akce (kdo, co, kdy provedl).
        </p>

        {/* Hlavní panel s výpisem audit logů */}
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="list-group list-group-flush">
              {/* Záznam 1 */}
              <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2">
                <span className="text-muted small font-monospace">
                  12:16:50
                </span>
                <span className="badge bg-danger">AUDIT</span>
                <span>
                  Admin <strong>Karlos</strong> provedl{" "}
                  <strong>Area Wipe</strong> v okruhu 150m
                </span>
              </div>

              {/* Záznam 2 */}
              <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2">
                <span className="text-muted small font-monospace">
                  12:05:12
                </span>
                <span className="badge bg-danger">AUDIT</span>
                <span>
                  Admin <strong>David_Mod</strong> použil příkaz{" "}
                  <strong>/revive</strong> na hráče{" "}
                  <strong>Jan Novák [15]</strong>
                </span>
              </div>

              {/* Záznam 3 */}
              <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2">
                <span className="text-muted small font-monospace">
                  11:42:00
                </span>
                <span className="badge bg-danger">AUDIT</span>
                <span>
                  Admin <strong>Karlos</strong> změnil skupinu hráče{" "}
                  <strong>Martin Procházka [21]</strong> na <code>vip</code>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}