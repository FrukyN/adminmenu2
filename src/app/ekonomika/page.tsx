export default function EkonomikaPage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Ekonomika</h1>
      <p className="lead">Přehled a správa serverové ekonomiky, firemních účtů a hráčských financí.</p>

      <div className="panel">
        <div className="status-grid">
          <div className="panel-status">
            <span className="k">Peníze v ekonomice</span>
            <strong id="statTotalMoney">$48,215,900</strong>
          </div>
          <div className="panel-status">
            <span className="k">Aktivní firmy</span>
            <strong id="statTotalCompanies">9</strong>
          </div>
          <div className="panel-status">
            <span className="k">Transakce za 24h</span>
            <strong id="statTransactions24h">1 284</strong>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-row">
          <h3>Úprava financí hráče</h3>
        </div>
        <div className="tools-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0,1fr))" }}>
          <div className="form-group">
            <label htmlFor="ecoPlayerId">ID Hráče</label>
            <input type="text" id="ecoPlayerId" placeholder="např. 15" />
          </div>
          <div className="form-group">
            <label htmlFor="ecoAmount">Částka</label>
            <input type="number" id="ecoAmount" placeholder="0" />
          </div>
          <div className="form-group">
            <label htmlFor="ecoAccountType">Typ účtu</label>
            <select id="ecoAccountType">
              <option value="cash">Hotovost</option>
              <option value="bank">Banka</option>
              <option value="black">Černé peníze</option>
            </select>
          </div>
          <div className="form-group">
            <label>&nbsp;</label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-small" id="btnEcoAdd">Přidat</button>
              <button className="btn btn-small btn-danger" id="btnEcoRemove">Odebrat</button>
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-row">
          <h3>Firemní účty</h3>
          <input type="text" className="input-search" id="companySearchInput" placeholder="Hledat firmu..." />
        </div>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Název firmy</th>
                <th>Majitel</th>
                <th>Zůstatek</th>
                <th>Zaměstnanci</th>
                <th style={{ textAlign: "right" }}>Akce</th>
              </tr>
            </thead>
            <tbody id="companyList">
              <tr>
                <td><strong>LSPD</strong></td>
                <td>Systém</td>
                <td><span className="text-success">$1,240,500</span></td>
                <td>18</td>
                <td className="table-actions">
                  <button className="btn btn-small" data-action="editCompanyBalance" data-id="lspd">Upravit</button>
                  <button className="btn btn-small btn-ghost" data-action="viewCompanyLog" data-id="lspd">Log</button>
                </td>
              </tr>
              <tr>
                <td><strong>Burger Shot</strong></td>
                <td>Karel Novák</td>
                <td><span className="text-success">$84,320</span></td>
                <td>4</td>
                <td className="table-actions">
                  <button className="btn btn-small" data-action="editCompanyBalance" data-id="burgershot">Upravit</button>
                  <button className="btn btn-small btn-ghost" data-action="viewCompanyLog" data-id="burgershot">Log</button>
                </td>
              </tr>
              <tr>
                <td><strong>Bennys</strong></td>
                <td>Petr Malý</td>
                <td><span className="text-danger">-$12,050</span></td>
                <td>2</td>
                <td className="table-actions">
                  <button className="btn btn-small" data-action="editCompanyBalance" data-id="bennys">Upravit</button>
                  <button className="btn btn-small btn-ghost" data-action="viewCompanyLog" data-id="bennys">Log</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <div className="section-row">
          <h3>Poslední transakce</h3>
        </div>
        <div className="logs-feed" id="economyLogsContainer">
          <div className="log-entry">
            <span className="log-time">12:21:03</span>
            <span className="badge badge-success">VKLAD</span>
            <span className="log-text">Hráč <strong>[15] Jan Novák</strong> vložil <strong>$5,000</strong> na bankovní účet</span>
          </div>
          <div className="log-entry">
            <span className="log-time">12:19:47</span>
            <span className="badge badge-danger">VÝBĚR</span>
            <span className="log-text">Hráč <strong>[8] Pavel S.</strong> vybral <strong>$1,200</strong> hotovosti</span>
          </div>
          <div className="log-entry">
            <span className="log-time">12:17:42</span>
            <span className="badge badge-accent">FIRMA</span>
            <span className="log-text">Společnost <strong>&apos;Burger Shot&apos;</strong> vyplatila výplaty zaměstnancům, celkem <strong>$3,400</strong></span>
          </div>
        </div>
      </div>
    </>
  );
}