export default function WhitelistPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Whitelist Žádosti</h1>
      <p className="lead text-muted mb-4">
        Schvalování nových hráčů do komunity.
      </p>

      {/* Hlavní panel s vyhledáváním a tabulkou žádostí */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Vyhledávání a počítadlo čekajících žádostí */}
          <div className="row g-3 align-items-center justify-content-between mb-3">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Hledat žadatele (Discord tag, Steam HEX)..."
              />
            </div>

            <div className="col-md-auto">
              <span
                className="badge bg-primary fs-6 fw-normal px-3 py-2"
                id="whitelistPendingBadge"
              >
                Čeká na schválení: 2
              </span>
            </div>
          </div>

          {/* Tabulka žádostí */}
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th>Discord / Jméno</th>
                  <th>Identifikátor</th>
                  <th>Datum</th>
                  <th>Stav</th>
                  <th className="text-end">Akce</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Kuba_RP</strong>{" "}
                    <span className="text-muted">(Jakub Malý)</span>
                  </td>
                  <td>
                    <code>license:4b22f08...</code>
                  </td>
                  <td className="text-muted">Dnes, 11:30</td>
                  <td>
                    <span className="badge bg-warning text-dark">Čeká</span>
                  </td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-success"
                        data-action="approveWhitelist"
                        data-id="4b22f08"
                      >
                        Schválit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        data-action="rejectWhitelist"
                        data-id="4b22f08"
                      >
                        Odmítnout
                      </button>
                    </div>
                  </td>
                </tr>

                <tr>
                  <td>
                    <strong>NightRider</strong>{" "}
                    <span className="text-muted">(Petr Černý)</span>
                  </td>
                  <td>
                    <code>license:8a13a91...</code>
                  </td>
                  <td className="text-muted">Včera, 22:15</td>
                  <td>
                    <span className="badge bg-warning text-dark">Čeká</span>
                  </td>
                  <td className="text-end">
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-success"
                        data-action="approveWhitelist"
                        data-id="8a13a91"
                      >
                        Schválit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        data-action="rejectWhitelist"
                        data-id="8a13a91"
                      >
                        Odmítnout
                      </button>
                    </div>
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