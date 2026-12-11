export default function DaPage() {
  return (
    <>
      <div className="tag">Přihlášen jako: Frukyn, Majitel</div>
      <h1>Databáze addonu</h1>
      <p className="lead">
        Přehled a správa addon vozidel, custom aut a MLO/YMAP interiérů na serveru.
      </p>

      {/* Horní statistiky */}
      <div className="panel">
        <div className="status-grid">
          <div className="panel-status">
            <span className="k">Custom Auta celkem</span>
            <strong id="statDosCars">1</strong>
          </div>
          <div className="panel-status">
            <span className="k">MLO / Interiéry celkem</span>
            <strong id="statDosMlo">18</strong>
          </div>
          <div className="panel-status">
            <span className="k">K prověření / Nehotové</span>
            <strong className="text-danger" id="statDosPending">0</strong>
          </div>
        </div>
      </div>

      {/* Hlavní tabulka se záložkami Auta / Interiéry */}
      <div className="panel">
        {/* Přepínač podzáložek a filtrace */}
        <div className="section-row" style={{ flexWrap: "wrap" }}>
          <div className="actions" style={{ margin: 0, gap: "0.5rem" }}>
            <button
              type="button"
              className="btn btn-small btn-tool active"
              id="btnDosTabCars"
              data-dostab="cars"
            >
              Auta
            </button>
            <button
              type="button"
              className="btn btn-small btn-tool"
              id="btnDosTabMlo"
              data-dostab="mlo"
            >
              Interiéry (MLO)
            </button>
          </div>
          <div style={{ display: "flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}>
            <input
              type="text"
              id="dosSearchInput"
              className="input-search"
              placeholder="Hledat podle názvu, složky, spawn kódu..."
            />
            <button className="btn btn-small" id="btnOpenAddDosModal">
              + Přidat položku
            </button>
          </div>
        </div>

        {/* TABULKA: AUTA */}
        <div className="table-container" id="dosTableCars">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "70px" }}>Obrázek</th>
                <th>Název</th>
                <th>Spawn kód</th>
                <th>Název složky</th>
                <th>Download Link</th>
                <th>Status</th>
                <th>Obchod / Typ</th>
                <th>Poznámka</th>
              </tr>
            </thead>
            <tbody id="dosCarsBody">
              <tr>
                <td>
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                    alt="6STR Annis ZR380 Custom"
                    className="dos-thumbnail"
                  />
                </td>
                <td><strong>6STR Annis ZR380 Custom</strong></td>
                <td><code>zr3806str</code></td>
                <td><code>Lore_Friendly_Car_Pack</code></td>
                <td>
                  <a
                    href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="table-link"
                  >
                    Otevřít odkaz ↗
                  </a>
                </td>
                <td><span className="badge badge-success">Aktivní</span></td>
                <td><span className="badge badge-warning">Custom vozidla - nesmí na silnici</span></td>
                <td className="text-muted">–</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* TABULKA: INTERIÉRY / MLO */}
        <div className="table-container hidden" id="dosTableMlo">
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "70px" }}>Obrázek</th>
                <th>Název</th>
                <th>Souřadnice</th>
                <th>Název složky</th>
                <th>Download Link</th>
                <th>Typ</th>
                <th>Poznámka / Využití</th>
              </tr>
            </thead>
            <tbody id="dosMloBody">
              <tr>
                <td>
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                    alt="brofx_mansion_18"
                    className="dos-thumbnail"
                  />
                </td>
                <td><strong>brofx_mansion_18</strong></td>
                <td><code>0, 0, 0</code></td>
                <td><code>brofx_mansion_18</code></td>
                <td>
                  <a href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning" target="_blank" rel="noopener noreferrer" className="table-link">
                    Otevřít odkaz ↗
                  </a>
                </td>
                <td><span className="badge badge-accent">MLO</span></td>
                <td>Frakční interiér - legal</td>
              </tr>
              <tr>
                <td>
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                    alt="Burger Shoot"
                    className="dos-thumbnail"
                  />
                </td>
                <td><strong>Burger Shoot</strong></td>
                <td><code>0, 0, 0</code></td>
                <td><code>burgershot_mlo</code></td>
                <td>
                  <a href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning" target="_blank" rel="noopener noreferrer" className="table-link">
                    Otevřít odkaz ↗
                  </a>
                </td>
                <td><span className="badge badge-accent">MLO</span></td>
                <td>Frakční interiér - legal</td>
              </tr>
              <tr>
                <td>
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                    alt="EMS Academy"
                    className="dos-thumbnail"
                  />
                </td>
                <td><strong>EMS Academy</strong></td>
                <td><code>0, 0, 0</code></td>
                <td><code>emsacademy_ymap</code></td>
                <td>
                  <a href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning" target="_blank" rel="noopener noreferrer" className="table-link">
                    Otevřít odkaz ↗
                  </a>
                </td>
                <td><span className="badge badge-warning">YMAP</span></td>
                <td>EMS</td>
              </tr>
              <tr>
                <td>
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                    alt="Taxi MLO"
                    className="dos-thumbnail"
                  />
                </td>
                <td><strong>Taxi MLO Station</strong></td>
                <td><code>0, 0, 0</code></td>
                <td><code>taxi_mlo</code></td>
                <td>
                  <a href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning" target="_blank" rel="noopener noreferrer" className="table-link">
                    Otevřít odkaz ↗
                  </a>
                </td>
                <td><span className="badge badge-accent">MLO</span></td>
                <td>Frakční interiér - legal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}