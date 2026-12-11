export default function LogyPage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Serverové Logy</h1>
      <p className="lead">Živý záznam herních akcí a událostí.</p>

      <div className="panel">
        <div className="section-row">
          <input
            type="text"
            className="input-search"
            id="logSearchInput"
            placeholder="Filtrovat log (ID, jméno, zbraň, částka)..."
          />
          <select id="logCategoryFilter" style={{ maxWidth: 220 }}>
            <option value="all">Všechny kategorie</option>
            <option value="kills">Zabití (Kills)</option>
            <option value="money">Finance &amp; Transakce</option>
            <option value="conn">Připojení / Odpojení</option>
            <option value="items">Inventář / Výměny</option>
          </select>
        </div>

        <div className="logs-feed" id="logsContainer">
          <div className="log-entry log-kill">
            <span className="log-time">12:18:04</span>
            <span className="badge badge-danger">KILL</span>
            <span className="log-text">
              <strong>[12] Jan Novak</strong> zabil hráče{' '}
              <strong>[4] Petr Svoboda</strong> zbraní <code>WEAPON_PISTOL</code>
            </span>
          </div>
          <div className="log-entry log-money">
            <span className="log-time">12:17:42</span>
            <span className="badge badge-accent">MONEY</span>
            <span className="log-text">
              Společnost <strong>&apos;police&apos;</strong> převedla{' '}
              <strong>$25,000</strong> na bankovní účet <strong>ID: 15</strong>
            </span>
          </div>
          <div className="log-entry log-conn">
            <span className="log-time">12:15:10</span>
            <span className="badge badge-success">CONNECT</span>
            <span className="log-text">
              Hráč <strong>Martin Procházka</strong> se připojil (ID: 21 | steam:1100001...)
            </span>
          </div>
          <div className="log-entry log-item">
            <span className="log-time">12:10:02</span>
            <span className="badge badge-warning">ITEM</span>
            <span className="log-text">
              Hráč <strong>[3] Tomas_K</strong> vložil <code>5x repairkit</code> do kufru vozidla{' '}
              <code>ABC 1234</code>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}