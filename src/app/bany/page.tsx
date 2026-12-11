export default function Bany() {
  return (
    <main className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Bany &amp; Varování</h1>
      <p className="lead text-muted mb-4">
        Správa aktivních banů, varování a rychlé udělení nového banu.
      </p>

      {/* Horní statistiky */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Aktivní bany
              </div>
              <div className="fs-4 fw-bold text-danger" id="statActiveBans">
                14
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Aktivní varování
              </div>
              <div className="fs-4 fw-bold text-warning" id="statActiveWarns">
                6
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Bany za posledních 24h
              </div>
              <div className="fs-4 fw-bold" id="statBans24h">
                2
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formulář: Nový ban */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="h5 card-title mb-3">Nový ban</h3>
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label htmlFor="banPlayerId" className="form-label">
                ID / Identifikátor hráče
              </label>
              <input
                type="text"
                id="banPlayerId"
                className="form-control"
                placeholder="např. 15 nebo license:..."
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="banReason" className="form-label">
                Důvod
              </label>
              <input
                type="text"
                id="banReason"
                className="form-control"
                placeholder="Cheating, RDM..."
              />
            </div>

            <div className="col-md-2">
              <label htmlFor="banDuration" className="form-label">
                Délka
              </label>
              <select id="banDuration" className="form-select">
                <option value="1h">1 hodina</option>
                <option value="1d">1 den</option>
                <option value="7d">7 dní</option>
                <option value="30d">30 dní</option>
                <option value="perm">Permanentní</option>
              </select>
            </div>

            <div className="col-md-2">
              <button
                type="button"
                className="btn btn-danger w-100"
                id="btnQuickBan"
              >
                Banovat
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabulka: Aktivní bany */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center justify-content-between mb-3">
            <div className="col-md-auto">
              <h3 className="h5 mb-0">Aktivní bany</h3>
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                id="banSearchInput"
                placeholder="Hledat podle jména nebo identifikátoru..."
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Hráč</th>
                  <th>Identifikátor</th>
                  <th>Důvod</th>
                  <th>Uděleno</th>
                  <th>Vyprší</th>
                  <th>Admin</th>
                  <th className="text-end">Akce</th>
                </tr>
              </thead>
              <tbody id="banList">
                <tr>
                  <td className="fw-bold">xNoScope_Petr</td>
                  <td>
                    <code>license:9f11c02...</code>
                  </td>
                  <td>Cheating (aimbot)</td>
                  <td className="text-muted">Dnes, 10:12</td>
                  <td>
                    <span className="badge bg-danger">Permanentní</span>
                  </td>
                  <td>Karlos</td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success"
                        data-action="unbanPlayer"
                        data-id="9f11c02"
                      >
                        Odbanovat
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        data-action="editban"
                        data-id="9f11c02"
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="fw-bold">Tomáš Bureš</td>
                  <td>
                    <code>license:33ab910...</code>
                  </td>
                  <td>RDM opakovaně</td>
                  <td className="text-muted">Včera, 21:04</td>
                  <td>
                    <span className="badge bg-warning text-dark">Za 6 dní</span>
                  </td>
                  <td>David_Mod</td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-success"
                        data-action="unbanPlayer"
                        data-id="33ab910"
                      >
                        Odbanovat
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        data-action="editban"
                        data-id="33ab910"
                      >
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Tabulka: Aktivní varování */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="h5 card-title mb-3">Aktivní varování</h3>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Hráč</th>
                  <th>Důvod</th>
                  <th>Počet varování</th>
                  <th>Uděleno</th>
                  <th>Admin</th>
                  <th className="text-end">Akce</th>
                </tr>
              </thead>
              <tbody id="warnList">
                <tr>
                  <td className="fw-bold">[15] Jan Novák</td>
                  <td>Nevhodné RP jednání</td>
                  <td>
                    <span className="badge bg-warning text-dark">2 / 3</span>
                  </td>
                  <td className="text-muted">Dnes, 09:40</td>
                  <td>David_Mod</td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      data-action="clearWarn"
                      data-id="15"
                    >
                      Zrušit
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-muted small mt-3 mb-0">
            Při dosažení 3 varování je hráč automaticky navržen k dočasnému banu.
          </p>
        </div>
      </div>
    </main>
  );
}