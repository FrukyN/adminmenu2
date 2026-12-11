export default function DaPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary">Přihlášen jako: Frukyn, Majitel</span>
      </div>

      <h1 className="display-5 fw-bold">Databáze addonu</h1>
      <p className="lead text-muted mb-4">
        Přehled a správa addon vozidel, custom aut a MLO/YMAP interiérů na serveru.
      </p>

      {/* Horní statistiky */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Custom Auta celkem
              </div>
              <div className="fs-4 fw-bold" id="statDosCars">
                1
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                MLO / Interiéry celkem
              </div>
              <div className="fs-4 fw-bold" id="statDosMlo">
                18
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                K prověření / Nehotové
              </div>
              <div className="fs-4 fw-bold text-danger" id="statDosPending">
                0
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hlavní panel se záložkami Auta / Interiéry */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Přepínač podzáložek, vyhledávání a tlačítko přidání */}
          <div className="row g-3 align-items-center justify-content-between mb-4">
            <div className="col-md-auto">
              <div className="btn-group" role="group" aria-label="Přepínač kategorií">
                <button
                  type="button"
                  className="btn btn-outline-primary active"
                  id="btnDosTabCars"
                  data-dostab="cars"
                >
                  Auta
                </button>
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  id="btnDosTabMlo"
                  data-dostab="mlo"
                >
                  Interiéry (MLO)
                </button>
              </div>
            </div>

            <div className="col-md-7">
              <div className="d-flex flex-wrap flex-sm-nowrap gap-2 justify-content-md-end">
                <input
                  type="text"
                  id="dosSearchInput"
                  className="form-control"
                  placeholder="Hledat podle názvu, složky, spawn kódu..."
                />
                <button
                  type="button"
                  className="btn btn-primary text-nowrap"
                  id="btnOpenAddDosModal"
                >
                  + Přidat položku
                </button>
              </div>
            </div>
          </div>

          {/* TABULKA: AUTA */}
          <div className="table-responsive" id="dosTableCars">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "80px" }}>Obrázek</th>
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
                      className="rounded border"
                      style={{ width: "64px", height: "36px", objectFit: "cover" }}
                    />
                  </td>
                  <td className="fw-bold">6STR Annis ZR380 Custom</td>
                  <td>
                    <code>zr3806str</code>
                  </td>
                  <td>
                    <code>Lore_Friendly_Car_Pack</code>
                  </td>
                  <td>
                    <a
                      href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-primary text-decoration-none fw-medium"
                    >
                      Otevřít odkaz ↗
                    </a>
                  </td>
                  <td>
                    <span className="badge bg-success">Aktivní</span>
                  </td>
                  <td>
                    <span className="badge bg-warning text-dark">
                      Custom vozidla - nesmí na silnici
                    </span>
                  </td>
                  <td className="text-muted">–</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* TABULKA: INTERIÉRY / MLO */}
          <div className="table-responsive d-none" id="dosTableMlo">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: "80px" }}>Obrázek</th>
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
                      className="rounded border"
                      style={{ width: "64px", height: "36px", objectFit: "cover" }}
                    />
                  </td>
                  <td className="fw-bold">brofx_mansion_18</td>
                  <td>
                    <code>0, 0, 0</code>
                  </td>
                  <td>
                    <code>brofx_mansion_18</code>
                  </td>
                  <td>
                    <a
                      href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-primary text-decoration-none fw-medium"
                    >
                      Otevřít odkaz ↗
                    </a>
                  </td>
                  <td>
                    <span className="badge bg-primary">MLO</span>
                  </td>
                  <td>Frakční interiér - legal</td>
                </tr>

                <tr>
                  <td>
                    <img
                      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                      alt="Burger Shoot"
                      className="rounded border"
                      style={{ width: "64px", height: "36px", objectFit: "cover" }}
                    />
                  </td>
                  <td className="fw-bold">Burger Shoot</td>
                  <td>
                    <code>0, 0, 0</code>
                  </td>
                  <td>
                    <code>burgershot_mlo</code>
                  </td>
                  <td>
                    <a
                      href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-primary text-decoration-none fw-medium"
                    >
                      Otevřít odkaz ↗
                    </a>
                  </td>
                  <td>
                    <span className="badge bg-primary">MLO</span>
                  </td>
                  <td>Frakční interiér - legal</td>
                </tr>

                <tr>
                  <td>
                    <img
                      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                      alt="EMS Academy"
                      className="rounded border"
                      style={{ width: "64px", height: "36px", objectFit: "cover" }}
                    />
                  </td>
                  <td className="fw-bold">EMS Academy</td>
                  <td>
                    <code>0, 0, 0</code>
                  </td>
                  <td>
                    <code>emsacademy_ymap</code>
                  </td>
                  <td>
                    <a
                      href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-primary text-decoration-none fw-medium"
                    >
                      Otevřít odkaz ↗
                    </a>
                  </td>
                  <td>
                    <span className="badge bg-warning text-dark">YMAP</span>
                  </td>
                  <td>EMS</td>
                </tr>

                <tr>
                  <td>
                    <img
                      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='36'%3E%3Crect width='64' height='36' fill='%2314133b'/%3E%3Ctext x='32' y='22' font-size='11' text-anchor='middle' fill='%235f84ff' font-family='sans-serif'%3EIMG%3C/text%3E%3C/svg%3E"
                      alt="Taxi MLO"
                      className="rounded border"
                      style={{ width: "64px", height: "36px", objectFit: "cover" }}
                    />
                  </td>
                  <td className="fw-bold">Taxi MLO Station</td>
                  <td>
                    <code>0, 0, 0</code>
                  </td>
                  <td>
                    <code>taxi_mlo</code>
                  </td>
                  <td>
                    <a
                      href="https://www.gta5-mods.com/vehicles/6str-annis-zr380-custom-add-on-tuning"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-primary text-decoration-none fw-medium"
                    >
                      Otevřít odkaz ↗
                    </a>
                  </td>
                  <td>
                    <span className="badge bg-primary">MLO</span>
                  </td>
                  <td>Frakční interiér - legal</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}