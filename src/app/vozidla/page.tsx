export default function VozidlaPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold mb-4">Správa vozidel</h1>

      {/* Hlavní panel s filtry a kartami vozidel */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Vyhledávání a filtr */}
          <div className="row g-3 align-items-center mb-4">
            <div className="col-md-6">
              <input
                type="text"
                id="vehicleSearchInput"
                className="form-control"
                placeholder="id, plate, vin, owner, model"
              />
            </div>

            <div className="col-md-4">
              <div className="input-group">
                <label className="input-group-text" htmlFor="vehicleSearchType">
                  Filter
                </label>
                <select id="vehicleSearchType" className="form-select">
                  <option value="none">Žádný filtr</option>
                  <option value="stored">V garáži</option>
                  <option value="outside">Zaparkované ve světě</option>
                  <option value="impounded">V depu</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mřížka karet vozidel */}
          <div className="row row-cols-1 row-cols-md-3 g-3" id="vehicleList">
            {/* Vozidlo 1 */}
            <div className="col">
              <div className="card h-100 border">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h3 className="h5 card-title fw-bold mb-0">
                      Karin Sultan Classic
                    </h3>
                    <span className="badge bg-success">
                      Zaparkované ve světě
                    </span>
                  </div>

                  <ul className="list-unstyled small mb-3">
                    <li className="mb-1">
                      <span className="text-muted">SPZ:</span>{" "}
                      <code>3ABC123</code>
                    </li>
                    <li className="mb-1">
                      <span className="text-muted">VIN:</span>{" "}
                      <span className="font-monospace">1FTAX1EF0...</span>
                    </li>
                    <li>
                      <span className="text-muted">Majitel:</span> Karel Cigan
                      [15]
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-auto w-100 btn-vehicle-modal"
                    data-plate="3ABC123"
                    data-model="Karin Sultan Classic"
                    data-owner="Karel Cigan [15]"
                    data-vin="1FTAX1EF0X9K48213"
                    data-fuel="72"
                    data-engine="94"
                    data-body="88"
                    data-status="Zaparkované ve světě"
                    data-status-class="badge-success"
                    data-locked="true"
                    data-impounded="false"
                  >
                    Spravovat
                  </button>
                </div>
              </div>
            </div>

            {/* Vozidlo 2 */}
            <div className="col">
              <div className="card h-100 border">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h3 className="h5 card-title fw-bold mb-0">
                      Vapid Police Cruiser
                    </h3>
                    <span className="badge bg-primary">V garáži</span>
                  </div>

                  <ul className="list-unstyled small mb-3">
                    <li className="mb-1">
                      <span className="text-muted">SPZ:</span>{" "}
                      <code>POLICE01</code>
                    </li>
                    <li className="mb-1">
                      <span className="text-muted">VIN:</span>{" "}
                      <span className="font-monospace">2GT4X9EF3...</span>
                    </li>
                    <li>
                      <span className="text-muted">Majitel:</span> Frakce -
                      Police
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-auto w-100 btn-vehicle-modal"
                    data-plate="POLICE01"
                    data-model="Vapid Police Cruiser"
                    data-owner="Frakce - Police"
                    data-vin="2GT4X9EF3H1177420"
                    data-fuel="100"
                    data-engine="100"
                    data-body="100"
                    data-status="V garáži"
                    data-status-class="badge-accent"
                    data-locked="true"
                    data-impounded="false"
                  >
                    Spravovat
                  </button>
                </div>
              </div>
            </div>

            {/* Vozidlo 3 */}
            <div className="col">
              <div className="card h-100 border">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h3 className="h5 card-title fw-bold mb-0">
                      Bravado Buffalo
                    </h3>
                    <span className="badge bg-danger">
                      V depu (nezaplaceno)
                    </span>
                  </div>

                  <ul className="list-unstyled small mb-3">
                    <li className="mb-1">
                      <span className="text-muted">SPZ:</span>{" "}
                      <code>7XKD991</code>
                    </li>
                    <li className="mb-1">
                      <span className="text-muted">VIN:</span>{" "}
                      <span className="font-monospace">9HT2M4KP1...</span>
                    </li>
                    <li>
                      <span className="text-muted">Majitel:</span> Marek
                      Podnikatel
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-auto w-100 btn-vehicle-modal"
                    data-plate="7XKD991"
                    data-model="Bravado Buffalo"
                    data-owner="Marek Podnikatel"
                    data-vin="9HT2M4KP1B5502391"
                    data-fuel="18"
                    data-engine="41"
                    data-body="22"
                    data-status="V depu (nezaplaceno)"
                    data-status-class="badge-danger"
                    data-locked="false"
                    data-impounded="true"
                  >
                    Spravovat
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}