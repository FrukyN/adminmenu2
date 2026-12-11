export default function LogyPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Serverové Logy</h1>
      <p className="lead text-muted mb-4">
        Živý záznam herních akcí a událostí.
      </p>

      {/* Hlavní panel s filtry a výpisem logů */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Vyhledávání a filtr kategorií */}
          <div className="row g-3 align-items-center mb-4">
            <div className="col-md-8">
              <input
                type="text"
                className="form-control"
                id="logSearchInput"
                placeholder="Filtrovat log (ID, jméno, zbraň, částka)..."
              />
            </div>

            <div className="col-md-4">
              <div className="input-group">
                <label
                  className="input-group-text"
                  htmlFor="logCategoryFilter"
                >
                  Kategorie
                </label>
                <select id="logCategoryFilter" className="form-select">
                  <option value="all">Všechny kategorie</option>
                  <option value="kills">Zabití (Kills)</option>
                  <option value="money">Finance &amp; Transakce</option>
                  <option value="conn">Připojení / Odpojení</option>
                  <option value="items">Inventář / Výměny</option>
                </select>
              </div>
            </div>
          </div>

          {/* Seznam logů */}
          <div
            className="list-group list-group-flush border-top border-bottom"
            id="logsContainer"
          >
            {/* Záznam: KILL */}
            <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2 log-entry log-kill">
              <span className="text-muted small font-monospace">12:18:04</span>
              <span className="badge bg-danger">KILL</span>
              <span>
                <strong>[12] Jan Novak</strong> zabil hráče{" "}
                <strong>[4] Petr Svoboda</strong> zbraní{" "}
                <code>WEAPON_PISTOL</code>
              </span>
            </div>

            {/* Záznam: MONEY */}
            <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2 log-entry log-money">
              <span className="text-muted small font-monospace">12:17:42</span>
              <span className="badge bg-primary">MONEY</span>
              <span>
                Společnost <strong>&apos;police&apos;</strong> převedla{" "}
                <strong className="text-success">$25,000</strong> na bankovní
                účet <strong>ID: 15</strong>
              </span>
            </div>

            {/* Záznam: CONNECT */}
            <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2 log-entry log-conn">
              <span className="text-muted small font-monospace">12:15:10</span>
              <span className="badge bg-success">CONNECT</span>
              <span>
                Hráč <strong>Martin Procházka</strong> se připojil (ID: 21 |{" "}
                <span className="font-monospace small text-muted">
                  steam:1100001...
                </span>
                )
              </span>
            </div>

            {/* Záznam: ITEM */}
            <div className="list-group-item px-0 py-3 d-flex flex-wrap align-items-center gap-2 log-entry log-item">
              <span className="text-muted small font-monospace">12:10:02</span>
              <span className="badge bg-warning text-dark">ITEM</span>
              <span>
                Hráč <strong>[3] Tomas_K</strong> vložil{" "}
                <code>5x repairkit</code> do kufru vozidla{" "}
                <code>ABC 1234</code>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}