export default function NastaveniPage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Nastavení Menu</h1>
      <p className="lead">Konfigurace zobrazení rozhraní a administrátorských voleb.</p>

      <div className="panel">
        <div className="settings-grid">
          <div className="card">
            <h3>Administrátorské Volby</h3>
            <div className="setting-item">
              <div>
                <strong>ASDASD</strong>
                <p className="k">text text .</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <div>
                <strong>Zobrazovat Player IDs</strong>
                <p className="k">Vykreslovat overhead ID štítky nad hlavami hráčů v okolí.</p>
              </div>
              <label className="switch">
                <input type="checkbox" id="settingShowIds" />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          <div className="card">
            <h3>Vzhled &amp; Rozhraní</h3>
            <div className="setting-item">
              <div>
                <strong>Zvuky rozhraní</strong>
                <p className="k">Přehrávat zvuky při kliknutí na tlačítka a přepínání tabů.</p>
              </div>
              <label className="switch">
                <input type="checkbox" defaultChecked />
                <span className="slider"></span>
              </label>
            </div>
            <div className="setting-item">
              <div>
                <strong>Průhlednost pozadí</strong>
                <p className="k">Úroveň rozostření (blur) na pozadí herního světa.</p>
              </div>
              <select style={{ maxWidth: "140px" }}>
                <option value="medium">Střední</option>
                <option value="none">Žádné</option>
                <option value="heavy">Silné</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-row">
          <h3>Discord Webhook Log</h3>
        </div>
        <div className="form-group">
          <label htmlFor="discordWebhookUrl">Webhook URL</label>
          <input type="text" id="discordWebhookUrl" placeholder="https://discord.com/api/webhooks/..." />
        </div>
        <div className="settings-grid" style={{ marginTop: "1rem" }}>
          <div className="setting-item">
            <span>Admin akce (audit log)</span>
            <label className="switch">
              <input type="checkbox" id="webhookAudit" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <span>Bany a varování</span>
            <label className="switch">
              <input type="checkbox" id="webhookBans" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <span>Ekonomika (transakce)</span>
            <label className="switch">
              <input type="checkbox" id="webhookEconomy" />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <span>Staff chat</span>
            <label className="switch">
              <input type="checkbox" id="webhookChat" />
              <span className="slider"></span>
            </label>
          </div>
        </div>
        <div className="actions" style={{ marginTop: "1rem" }}>
          <button className="btn btn-small" id="btnSaveWebhook">Uložit</button>
          <button className="btn btn-small btn-ghost" id="btnTestWebhook">Odeslat testovací zprávu</button>
        </div>
      </div>
    </>
  );
}