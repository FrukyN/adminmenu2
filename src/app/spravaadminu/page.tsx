export default function SpravaAdminuPage() {
  return (
      <>
        <div className="tag js-whoami">Přihlášen jako: …</div>
        <h1>Správa Administrátorů</h1>
        <p className="lead">Přiřazování práv a administrátorských rolí členům týmu.</p>

        <div className="panel">
          <div className="section-row">
            <h3>Aktivní Členové Týmu</h3>
            <button className="btn btn-small" id="btnOpenAddAdminModal">+ Přidat Nového Admina</button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Admin Jméno</th>
                  <th>Identifikátor</th>
                  <th>Role / Oprávnění</th>
                  <th style={{ textAlign: "right" }}>Akce</th>
                </tr>
              </thead>
              <tbody id="adminList">
                <tr data-admin-row="Karlos">
                  <td><strong>Karlos (Owner)</strong></td>
                  <td><code>license:98c21a44...</code></td>
                  <td><span className="badge badge-accent">SuperAdmin</span></td>
                  <td className="table-actions">
                    <button className="btn btn-small btn-ghost" disabled>Upravit</button>
                  </td>
                </tr>
                <tr data-admin-row="David_Mod">
                  <td><strong>David_Mod</strong></td>
                  <td><code>license:12f77bc1...</code></td>
                  <td><span className="badge badge-warning">Trial Admin</span></td>
                  <td className="table-actions">
                    <button className="btn btn-small btn-edit-permissions" data-admin="David_Mod">Upravit Práva</button>
                    <button
                      className="btn btn-small btn-danger"
                      data-action="removeAdmin"
                      data-admin="David_Mod"
                      data-confirm="Opravdu chceš odebrat administrátorská práva hráči David_Mod?"
                    >
                      Odebrat
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="panel">
          <div className="section-row">
            <h3>Staff Duty Tracking</h3>
            <span className="k">Posledních 7 dní</span>
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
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
                  <td><strong>Karlos</strong></td>
                  <td>18h 42m</td>
                  <td>27</td>
                  <td>1m 20s</td>
                  <td><span className="badge badge-success">Na duty</span></td>
                </tr>
                <tr>
                  <td><strong>David_Mod</strong></td>
                  <td>6h 05m</td>
                  <td>9</td>
                  <td>3m 45s</td>
                  <td><span className="badge badge-danger">Mimo duty</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </>
  );
}