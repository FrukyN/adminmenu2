export default function WhitelistPage() {
  return (
                    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Whitelist Žádosti</h1>
      <p className="lead">Schvalování nových hráčů do komunity.</p>

      <div className="panel">
        <div className="section-row">
          <input
            type="text"
            className="input-search"
            placeholder="Hledat žadatele (Discord tag, Steam HEX)..."
          />
          <span className="badge badge-accent" id="whitelistPendingBadge">
            Čeká na schválení: 2
          </span>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Discord / Jméno</th>
                <th>Identifikátor</th>
                <th>Datum</th>
                <th>Stav</th>
                <th style={{ textAlign: "right" }}>Akce</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Kuba_RP</strong> (Jakub Malý)</td>
                <td><code>license:4b22f08...</code></td>
                <td>Dnes, 11:30</td>
                <td><span className="badge badge-warning">Čeká</span></td>
                <td className="table-actions">
                  <button className="btn btn-small" data-action="approveWhitelist" data-id="4b22f08">
                    Schválit
                  </button>
                  <button className="btn btn-small btn-danger" data-action="rejectWhitelist" data-id="4b22f08">
                    Odmítnout
                  </button>
                </td>
              </tr>
              <tr>
                <td><strong>NightRider</strong> (Petr Černý)</td>
                <td><code>license:8a13a91...</code></td>
                <td>Včera, 22:15</td>
                <td><span className="badge badge-warning">Čeká</span></td>
                <td className="table-actions">
                  <button className="btn btn-small" data-action="approveWhitelist" data-id="8a13a91">
                    Schválit
                  </button>
                  <button className="btn btn-small btn-danger" data-action="rejectWhitelist" data-id="8a13a91">
                    Odmítnout
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}