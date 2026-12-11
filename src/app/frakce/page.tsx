export default function FrakcePage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold mb-4">Správa frakcí</h1>

      {/* Hlavní panel s filtry a kartami frakcí */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Vyhledávání a filtr */}
          <div className="row g-3 align-items-center mb-4">
            <div className="col-md-6">
              <input
                type="text"
                id="frakceSearchInput"
                className="form-control"
                placeholder="id, název, typ, vlastník"
              />
            </div>

            <div className="col-md-4">
              <div className="input-group">
                <label className="input-group-text" htmlFor="frakceSearchType">
                  Filter
                </label>
                <select id="frakceSearchType" className="form-select">
                  <option value="none">Žádný filtr</option>
                  <option value="gov">Vládní frakce</option>
                  <option value="private">Soukromá frakce</option>
                  <option value="noaccount">Nemá účet</option>
                </select>
              </div>
            </div>
          </div>

          {/* Mřížka karet frakcí */}
          <div className="row row-cols-1 row-cols-md-3 g-3" id="frakceList">
            {/* Frakce 1 */}
            <div className="col">
              <div className="card h-100 border">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <h3 className="h5 card-title fw-bold mb-0">
                      Police Department (LSPD)
                    </h3>
                    <span className="badge bg-primary">Vládní</span>
                  </div>

                  <ul className="list-unstyled small mb-3">
                    <li className="mb-1">
                      <span className="text-muted">Bankovní účet:</span>{" "}
                      <span className="text-success fw-medium">Aktivní</span>
                    </li>
                    <li className="mb-1">
                      <span className="text-muted">Zůstatek:</span>{" "}
                      <span className="fw-bold text-success">$1,240,500</span>
                    </li>
                    <li>
                      <span className="text-muted">Členové:</span> 18
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-auto w-100 btn-frakce-modal"
                    data-faction="lspd"
                    data-faction-label="Police Department (LSPD)"
                    data-type="Vládní"
                    data-account="Aktivní"
                    data-account-class="text-success"
                    data-balance="1240500"
                    data-members="18"
                    data-boss="Karlos"
                  >
                    Spravovat
                  </button>
                </div>
              </div>
            </div>

            {/* Frakce 2 */}
            <div className="col">
              <div className="card h-100 border">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <h3 className="h5 card-title fw-bold mb-0">
                      EMS / Pillbox Hospital
                    </h3>
                    <span className="badge bg-primary">Vládní</span>
                  </div>

                  <ul className="list-unstyled small mb-3">
                    <li className="mb-1">
                      <span className="text-muted">Bankovní účet:</span>{" "}
                      <span className="text-success fw-medium">Aktivní</span>
                    </li>
                    <li className="mb-1">
                      <span className="text-muted">Zůstatek:</span>{" "}
                      <span className="fw-bold text-success">$560,200</span>
                    </li>
                    <li>
                      <span className="text-muted">Členové:</span> 9
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-auto w-100 btn-frakce-modal"
                    data-faction="ems"
                    data-faction-label="EMS / Pillbox Hospital"
                    data-type="Vládní"
                    data-account="Aktivní"
                    data-account-class="text-success"
                    data-balance="560200"
                    data-members="9"
                    data-boss="Dr. Nováková"
                  >
                    Spravovat
                  </button>
                </div>
              </div>
            </div>

            {/* Frakce 3 */}
            <div className="col">
              <div className="card h-100 border">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start gap-2 mb-3">
                    <h3 className="h5 card-title fw-bold mb-0">
                      Bennys Motorworks
                    </h3>
                    <span className="badge bg-secondary">Soukromá</span>
                  </div>

                  <ul className="list-unstyled small mb-3">
                    <li className="mb-1">
                      <span className="text-muted">Bankovní účet:</span>{" "}
                      <span className="text-danger fw-medium">Neaktivní</span>
                    </li>
                    <li className="mb-1">
                      <span className="text-muted">Zůstatek:</span>{" "}
                      <span className="fw-bold text-danger">-$12,050</span>
                    </li>
                    <li>
                      <span className="text-muted">Členové:</span> 2
                    </li>
                  </ul>

                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary mt-auto w-100 btn-frakce-modal"
                    data-faction="bennys"
                    data-faction-label="Bennys Motorworks"
                    data-type="Soukromá"
                    data-account="Neaktivní"
                    data-account-class="text-danger"
                    data-balance="-12050"
                    data-members="2"
                    data-boss="Petr Malý"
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