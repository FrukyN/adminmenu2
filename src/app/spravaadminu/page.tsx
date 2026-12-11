export default function SpravaAdminuPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Správa Administrátorů</h1>
      <p className="lead text-muted mb-4">
        Přiřazování práv a administrátorských rolí členům týmu.
      </p>

      {/* Panel 1: Aktivní členové týmu */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <h3 className="h5 mb-0">Aktivní Členové Týmu</h3>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              id="btnOpenAddAdminModal"
            >
              + Přidat Nového Admina
            </button>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Admin Jméno</th>
                  <th>Identifikátor</th>
                  <th>Role / Oprávnění</th>
                  <th className="text-end">Akce</th>
                </tr>
              </thead>
              <tbody id="adminList">
                <tr data-admin-row="Karlos">
                  <td className="fw-bold">Karlos (Owner)</td>
                  <td>
                    <code>license:98c21a44...</code>
                  </td>
                  <td>
                    <span className="badge bg-primary">SuperAdmin</span>
                  </td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      disabled
                    >
                      Upravit
                    </button>
                  </td>
                </tr>

                <tr data-admin-row="David_Mod">
                  <td className="fw-bold">David_Mod</td>
                  <td>
                    <code>license:12f77bc1...</code>
                  </td>
                  <td>
                    <span className="badge bg-warning text-dark">
                      Trial Admin
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary btn-edit-permissions"
                        data-admin="David_Mod"
                      >
                        Upravit Práva
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        data-action="removeAdmin"
                        data-admin="David_Mod"
                        data-confirm="Opravdu chceš odebrat administrátorská práva hráči David_Mod?"
                      >
                        Odebrat
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Panel 2: Staff Duty Tracking */}
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <h3 className="h5 mb-0">Staff Duty Tracking</h3>
            <span className="text-muted small">Posledních 7 dní</span>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Admin</th>
                  <th>Hodiny na duty</th>
                  <th>Vyřešené reporty</th>
                  <th>Průměrná reakce</th>
                  <th>Stav</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="fw-bold">Karlos</td>
                  <td>18h 42m</td>
                  <td>27</td>
                  <td className="text-muted">1m 20s</td>
                  <td>
                    <span className="badge bg-success">Na duty</span>
                  </td>
                </tr>

                <tr>
                  <td className="fw-bold">David_Mod</td>
                  <td>6h 05m</td>
                  <td>9</td>
                  <td className="text-muted">3m 45s</td>
                  <td>
                    <span className="badge bg-danger">Mimo duty</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}