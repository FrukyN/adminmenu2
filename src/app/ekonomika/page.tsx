export default function EkonomikaPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Ekonomika</h1>
      <p className="lead text-muted mb-4">
        Přehled a správa serverové ekonomiky, firemních účtů a hráčských financí.
      </p>

      {/* Horní statistiky */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Peníze v ekonomice
              </div>
              <div className="fs-4 fw-bold text-success" id="statTotalMoney">
                $48,215,900
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Aktivní firmy
              </div>
              <div className="fs-4 fw-bold" id="statTotalCompanies">
                9
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Transakce za 24h
              </div>
              <div className="fs-4 fw-bold" id="statTransactions24h">
                1 284
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formulář: Úprava financí hráče */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="h5 card-title mb-3">Úprava financí hráče</h3>
          <div className="row g-3 align-items-end">
            <div className="col-md-3">
              <label htmlFor="ecoPlayerId" className="form-label">
                ID Hráče
              </label>
              <input
                type="text"
                id="ecoPlayerId"
                className="form-control"
                placeholder="např. 15"
              />
            </div>

            <div className="col-md-3">
              <label htmlFor="ecoAmount" className="form-label">
                Částka
              </label>
              <input
                type="number"
                id="ecoAmount"
                className="form-control"
                placeholder="0"
              />
            </div>

            <div className="col-md-3">
              <label htmlFor="ecoAccountType" className="form-label">
                Typ účtu
              </label>
              <select id="ecoAccountType" className="form-select">
                <option value="cash">Hotovost</option>
                <option value="bank">Banka</option>
                <option value="black">Černé peníze</option>
              </select>
            </div>

            <div className="col-md-3">
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="btn btn-success w-100"
                  id="btnEcoAdd"
                >
                  Přidat
                </button>
                <button
                  type="button"
                  className="btn btn-danger w-100"
                  id="btnEcoRemove"
                >
                  Odebrat
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabulka: Firemní účty */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3 align-items-center justify-content-between mb-3">
            <div className="col-md-auto">
              <h3 className="h5 mb-0">Firemní účty</h3>
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                id="companySearchInput"
                placeholder="Hledat firmu..."
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Název firmy</th>
                  <th>Majitel</th>
                  <th>Zůstatek</th>
                  <th>Zaměstnanci</th>
                  <th className="text-end">Akce</th>
                </tr>
              </thead>
              <tbody id="companyList">
                <tr>
                  <td className="fw-bold">LSPD</td>
                  <td>Systém</td>
                  <td>
                    <span className="text-success fw-medium">$1,240,500</span>
                  </td>
                  <td>18</td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        data-action="editCompanyBalance"
                        data-id="lspd"
                      >
                        Upravit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        data-action="viewCompanyLog"
                        data-id="lspd"
                      >
                        Log
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="fw-bold">Burger Shot</td>
                  <td>Karel Novák</td>
                  <td>
                    <span className="text-success fw-medium">$84,320</span>
                  </td>
                  <td>4</td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        data-action="editCompanyBalance"
                        data-id="burgershot"
                      >
                        Upravit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        data-action="viewCompanyLog"
                        data-id="burgershot"
                      >
                        Log
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td className="fw-bold">Bennys</td>
                  <td>Petr Malý</td>
                  <td>
                    <span className="text-danger fw-medium">-$12,050</span>
                  </td>
                  <td>2</td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        data-action="editCompanyBalance"
                        data-id="bennys"
                      >
                        Upravit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        data-action="viewCompanyLog"
                        data-id="bennys"
                      >
                        Log
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Feed: Poslední transakce */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="h5 card-title mb-3">Poslední transakce</h3>

          <div className="list-group list-group-flush" id="economyLogsContainer">
            <div className="list-group-item px-0 d-flex flex-wrap align-items-center gap-2">
              <span className="text-muted small font-monospace">12:21:03</span>
              <span className="badge bg-success">VKLAD</span>
              <span>
                Hráč <strong>[15] Jan Novák</strong> vložil{" "}
                <strong>$5,000</strong> na bankovní účet
              </span>
            </div>

            <div className="list-group-item px-0 d-flex flex-wrap align-items-center gap-2">
              <span className="text-muted small font-monospace">12:19:47</span>
              <span className="badge bg-danger">VÝBĚR</span>
              <span>
                Hráč <strong>[8] Pavel S.</strong> vybral{" "}
                <strong>$1,200</strong> hotovosti
              </span>
            </div>

            <div className="list-group-item px-0 d-flex flex-wrap align-items-center gap-2">
              <span className="text-muted small font-monospace">12:17:42</span>
              <span className="badge bg-primary">FIRMA</span>
              <span>
                Společnost <strong>&apos;Burger Shot&apos;</strong> vyplatila
                výplaty zaměstnancům, celkem <strong>$3,400</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}