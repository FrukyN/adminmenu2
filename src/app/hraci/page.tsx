export default function HraciPage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Správa hráčů</h1>

      <div className="panel">
        <div className="status-grid">
          <div className="panel-status">
            <span className="k">Celkem připojených hráčů</span>
            <strong id="statPlayersTotalConnected">24</strong>
          </div>
          <div className="panel-status">
            <span className="k">Připojení hráči posledních 24h</span>
            <strong id="statPlayersConnected24h">57</strong>
          </div>
          <div className="panel-status">
            <span className="k">Noví hráči za posledních 24h</span>
            <strong id="statPlayersNew24h">+8</strong>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="section-row">
          <input
            type="text"
            id="playerSearchInput"
            className="input-search"
            placeholder="userId, username, license, steam, fivem, discord"
          />

          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span>Filter:</span>
            <select id="playerSearchType" className="input-search2">
              <option value="none">Žádný filtr</option>
              <option value="admin">Je admin</option>
              <option value="whitelist">Má whitelist</option>
              <option value="note">Má o sobě poznámku</option>
              <option value="ban">Měl ban/warn</option>
              <option value="newbie">Nový hráč</option>
            </select>
          </div>

          <label className="inline-checkbox">
            <input type="checkbox" id="searchOffline" />
            <span>Zobrazit jen online hráče</span>
          </label>
        </div>

        {/* NOVÝ SEZNAM HRÁČŮ POD SEBOU DLE PŘEDLOHY */}
        <div className="player-table-container">
          <table className="player-table">
            <thead>
              <tr>
                <th className="sortable-th" data-sort="name">
                  PLAYER <span className="sort-arrow">⇅</span>
                </th>
                <th className="sortable-th" data-sort="status">
                  STATUS <span className="sort-arrow">⇅</span>
                </th>
                <th className="sortable-th" data-sort="playtime">
                  PLAYTIME <span className="sort-arrow">⇅</span>
                </th>
                <th className="sortable-th" data-sort="points">
                  POINTS <span className="sort-arrow">⇅</span>
                </th>
                <th className="sortable-th" data-sort="firstseen">
                  FIRST SEEN <span className="sort-arrow">⇅</span>
                </th>
                <th className="sortable-th active-sort" data-sort="lastseen">
                  LAST SEEN <span className="sort-arrow">↓</span>
                </th>
                <th style={{ width: "32px" }}></th>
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
                <td className="col-player">
                  <div className="player-avatar-box">
                    <span className="avatar-letter">F</span>
                    <span className="avatar-id">15</span>
                  </div>
                  <div className="player-meta">
                    <span className="player-main-name">FrukyN</span>
                    <span className="player-sub-name">Karel Cigan (Police)</span>
                  </div>
                </td>
                <td>
                  <span className="status-pill status-online">
                    <span className="status-dot"></span> Online | 15
                  </span>
                </td>
                <td className="col-muted">1d 17h</td>
                <td className="col-points">—</td>
                <td className="col-muted">6 minutes ago</td>
                <td className="col-lastseen">Online</td>
                <td className="col-arrow">
                  <button
                    className="row-action-btn btn-modal"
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
                <td className="col-player">
                  <div className="player-avatar-box">
                    <span className="avatar-letter">P</span>
                    <span className="avatar-id">8</span>
                  </div>
                  <div className="player-meta">
                    <span className="player-main-name">Pavel_S</span>
                    <span className="player-sub-name">Pavel Stárek</span>
                  </div>
                </td>
                <td>
                  <span className="status-pill status-online">
                    <span className="status-dot"></span> Online | 8
                  </span>
                </td>
                <td className="col-muted">1d 14h</td>
                <td className="col-points val-highlight">2</td>
                <td className="col-muted">yesterday</td>
                <td className="col-lastseen">Online</td>
                <td className="col-arrow">
                  <button
                    className="row-action-btn btn-modal"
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
                <td className="col-player">
                  <div className="player-avatar-box">
                    <span className="avatar-letter">K</span>
                    <span className="avatar-id offline-id">—</span>
                  </div>
                  <div className="player-meta">
                    <div className="name-with-tag">
                      <span className="player-main-name">Karol01</span>
                      <span className="tag-suspicious">Suspicious</span>
                    </div>
                    <span className="player-sub-name">Marek Podnikatel</span>
                  </div>
                </td>
                <td>
                  <span className="status-pill status-banned">
                    <span className="status-dot"></span> Offline
                  </span>
                </td>
                <td className="col-muted">16h 10m</td>
                <td className="col-points val-highlight">8</td>
                <td className="col-muted">5 days ago</td>
                <td className="col-lastseen">5 days ago</td>
                <td className="col-arrow">
                  <button
                    className="row-action-btn btn-modal"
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
    </>
  );
}