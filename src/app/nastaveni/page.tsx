export default function NastaveniPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Nastavení Menu</h1>
      <p className="lead text-muted mb-4">
        Konfigurace zobrazení rozhraní a administrátorských voleb.
      </p>

      {/* Horní dvousloupcová mřížka nastavení */}
      <div className="row g-4 mb-4">
        {/* Karta 1: Administrátorské Volby */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3 className="h5 card-title mb-3">Administrátorské Volby</h3>

              <div className="list-group list-group-flush">
                <div className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center gap-3">
                  <div>
                    <div className="fw-bold">ASDASD</div>
                    <div className="text-muted small">text text .</div>
                  </div>
                  <div className="form-check form-switch m-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      defaultChecked
                    />
                  </div>
                </div>

                <div className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center gap-3">
                  <div>
                    <div className="fw-bold">Zobrazovat Player IDs</div>
                    <div className="text-muted small">
                      Vykreslovat overhead ID štítky nad hlavami hráčů v okolí.
                    </div>
                  </div>
                  <div className="form-check form-switch m-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      id="settingShowIds"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Karta 2: Vzhled & Rozhraní */}
        <div className="col-md-6">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <h3 className="h5 card-title mb-3">Vzhled &amp; Rozhraní</h3>

              <div className="list-group list-group-flush">
                <div className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center gap-3">
                  <div>
                    <div className="fw-bold">Zvuky rozhraní</div>
                    <div className="text-muted small">
                      Přehrávat zvuky při kliknutí na tlačítka a přepínání tabů.
                    </div>
                  </div>
                  <div className="form-check form-switch m-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      defaultChecked
                    />
                  </div>
                </div>

                <div className="list-group-item px-0 py-3 d-flex justify-content-between align-items-center gap-3">
                  <div>
                    <div className="fw-bold">Průhlednost pozadí</div>
                    <div className="text-muted small">
                      Úroveň rozostření (blur) na pozadí herního světa.
                    </div>
                  </div>
                  <select
                    className="form-select form-select-sm flex-shrink-0"
                    style={{ maxWidth: "140px" }}
                  >
                    <option value="medium">Střední</option>
                    <option value="none">Žádné</option>
                    <option value="heavy">Silné</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Spodní panel: Discord Webhook Log */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="h5 card-title mb-3">Discord Webhook Log</h3>

          <div className="mb-3">
            <label htmlFor="discordWebhookUrl" className="form-label">
              Webhook URL
            </label>
            <input
              type="text"
              className="form-control"
              id="discordWebhookUrl"
              placeholder="https://discord.com/api/webhooks/..."
            />
          </div>

          <div className="row g-3 mb-4">
            <div className="col-sm-6">
              <div className="border rounded p-2 px-3 d-flex justify-content-between align-items-center">
                <label className="form-check-label" htmlFor="webhookAudit">
                  Admin akce (audit log)
                </label>
                <div className="form-check form-switch m-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="webhookAudit"
                    defaultChecked
                  />
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="border rounded p-2 px-3 d-flex justify-content-between align-items-center">
                <label className="form-check-label" htmlFor="webhookBans">
                  Bany a varování
                </label>
                <div className="form-check form-switch m-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="webhookBans"
                    defaultChecked
                  />
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="border rounded p-2 px-3 d-flex justify-content-between align-items-center">
                <label className="form-check-label" htmlFor="webhookEconomy">
                  Ekonomika (transakce)
                </label>
                <div className="form-check form-switch m-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="webhookEconomy"
                  />
                </div>
              </div>
            </div>

            <div className="col-sm-6">
              <div className="border rounded p-2 px-3 d-flex justify-content-between align-items-center">
                <label className="form-check-label" htmlFor="webhookChat">
                  Staff chat
                </label>
                <div className="form-check form-switch m-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="webhookChat"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary"
              id="btnSaveWebhook"
            >
              Uložit
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              id="btnTestWebhook"
            >
              Odeslat testovací zprávu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}