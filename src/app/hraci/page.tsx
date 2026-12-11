export default function HraciPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold mb-4">Správa hráčů</h1>

      {/* Horní statistiky */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Celkem připojených hráčů
              </div>
              <div className="fs-4 fw-bold" id="statPlayersTotalConnected">
                24
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Připojení hráči posledních 24h
              </div>
              <div className="fs-4 fw-bold" id="statPlayersConnected24h">
                57
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">
                Noví hráči za posledních 24h
              </div>
              <div className="fs-4 fw-bold text-success" id="statPlayersNew24h">
                +8
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Panel s filtry a tabulkou */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Vyhledávání a filtry */}
          <div className="row g-3 align-items-center mb-3">
            <div className="col-md-5">
              <input
                type="text"
                id="playerSearchInput"
                className="form-control"
                placeholder="userId, username, license, steam, fivem, discord"
              />
            </div>

            <div className="col-md-4">
              <div className="input-group">
                <label className="input-group-text" htmlFor="playerSearchType">
                  Filter
                </label>
                <select id="playerSearchType" className="form-select">
                  <option value="none">Žádný filtr</option>
                  <option value="admin">Je admin</option>
                  <option value="whitelist">Má whitelist</option>
                  <option value="note">Má o sobě poznámku</option>
                  <option value="ban">Měl ban/warn</option>
                  <option value="newbie">Nový hráč</option>
                </select>
              </div>
            </div>

            <div className="col-md-3 d-flex justify-content-md-end">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="searchOffline"
                />
                <label className="form-check-label" htmlFor="searchOffline">
                  Zobrazit jen online hráče
                </label>
              </div>
            </div>
          </div>

          {/* Tabulka hráčů */}
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th
                    className="sortable-th"
                    data-sort="name"
                    style={{ cursor: "pointer" }}
                  >
                    PLAYER <span className="text-muted small">⇅</span>
                  </th>
                  <th
                    className="sortable-th"
                    data-sort="status"
                    style={{ cursor: "pointer" }}
                  >
                    STATUS <span className="text-muted small">⇅</span>
                  </th>
                  <th
                    className="sortable-th"
                    data-sort="playtime"
                    style={{ cursor: "pointer" }}
                  >
                    PLAYTIME <span className="text-muted small">⇅</span>
                  </th>
                  <th
                    className="sortable-th"
                    data-sort="points"
                    style={{ cursor: "pointer" }}
                  >
                    POINTS <span className="text-muted small">⇅</span>
                  </th>
                  <th
                    className="sortable-th"
                    data-sort="firstseen"
                    style={{ cursor: "pointer" }}
                  >
                    FIRST SEEN <span className="text-muted small">⇅</span>
                  </th>
                  <th
                    className="sortable-th active-sort"
                    data-sort="lastseen"
                    style={{ cursor: "pointer" }}
                  >
                    LAST SEEN <span className="small">↓</span>
                  </th>
                  <th style={{ width: "44px" }}></th>
                </tr>
              </thead>

              <tbody id="playerList">
                {/* Hráč 1 */}
                <tr
                  className="player-row"
                  data-player="15"
                  data-name="FrukyN"
                  data-status="online"
                  data-points="0"
                  data-playtime="41"
                  data-firstseen="6"
                  data-lastseen="1"
                >
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="position-relative d-flex align-items-center justify-content-center rounded bg-secondary text-white fw-bold flex-shrink-0"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <span>F</span>
                        <span
                          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                          style={{ fontSize: "0.65rem" }}
                        >
                          15
                        </span>
                      </div>
                      <div>
                        <div className="fw-bold">FrukyN</div>
                        <div className="text-muted small">
                          Karel Cigan (Police)
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge rounded-pill bg-success">
                      Online | 15
                    </span>
                  </td>
                  <td className="text-muted">1d 17h</td>
                  <td className="text-muted">—</td>
                  <td className="text-muted">6 minutes ago</td>
                  <td className="text-success fw-medium">Online</td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary btn-modal"
                      data-player="15"
                      data-name="FrukyN"
                      title="Spravovat"
                    >
                      &#8250;
                    </button>
                  </td>
                </tr>

                {/* Hráč 2 */}
                <tr
                  className="player-row"
                  data-player="8"
                  data-name="Pavel_S"
                  data-status="online"
                  data-points="2"
                  data-playtime="38"
                  data-firstseen="1440"
                  data-lastseen="2"
                >
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="position-relative d-flex align-items-center justify-content-center rounded bg-secondary text-white fw-bold flex-shrink-0"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <span>P</span>
                        <span
                          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark"
                          style={{ fontSize: "0.65rem" }}
                        >
                          8
                        </span>
                      </div>
                      <div>
                        <div className="fw-bold">Pavel_S</div>
                        <div className="text-muted small">Pavel Stárek</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge rounded-pill bg-success">
                      Online | 8
                    </span>
                  </td>
                  <td className="text-muted">1d 14h</td>
                  <td className="fw-bold text-warning">2</td>
                  <td className="text-muted">yesterday</td>
                  <td className="text-success fw-medium">Online</td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary btn-modal"
                      data-player="8"
                      data-name="Pavel_S"
                      title="Spravovat"
                    >
                      &#8250;
                    </button>
                  </td>
                </tr>

                {/* Hráč 3 (Offline / Podezřelý / Ban) */}
                <tr
                  className="player-row"
                  data-player="offline_Karol01"
                  data-name="Karol01"
                  data-status="offline"
                  data-points="8"
                  data-playtime="16"
                  data-firstseen="7200"
                  data-lastseen="7200"
                >
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div
                        className="position-relative d-flex align-items-center justify-content-center rounded bg-secondary bg-opacity-50 text-white fw-bold flex-shrink-0"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <span>K</span>
                        <span
                          className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary"
                          style={{ fontSize: "0.65rem" }}
                        >
                          —
                        </span>
                      </div>
                      <div>
                        <div className="d-flex align-items-center gap-2">
                          <span className="fw-bold">Karol01</span>
                          <span className="badge bg-warning text-dark">
                            Suspicious
                          </span>
                        </div>
                        <div className="text-muted small">Marek Podnikatel</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge rounded-pill bg-danger">
                      Offline
                    </span>
                  </td>
                  <td className="text-muted">16h 10m</td>
                  <td className="fw-bold text-danger">8</td>
                  <td className="text-muted">5 days ago</td>
                  <td className="text-muted">5 days ago</td>
                  <td className="text-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary btn-modal"
                      data-player="offline_Karol01"
                      data-name="Karol01"
                      data-offline="true"
                      title="Offline Správa"
                    >
                      &#8250;
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}