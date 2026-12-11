export default function Bany() {
  return (
        <main>
            <div className="tag js-whoami">Přihlášen jako: …</div>
            <h1>Bany &amp; Varování</h1>
            <p className="lead">Správa aktivních banů, varování a rychlé udělení nového banu.</p>

            <div className="panel">
                <div className="status-grid">
                    <div className="panel-status"><span className="k">Aktivní bany</span><strong id="statActiveBans">14</strong></div>
                    <div className="panel-status"><span className="k">Aktivní varování</span><strong id="statActiveWarns">6</strong></div>
                    <div className="panel-status"><span className="k">Bany za posledních 24h</span><strong id="statBans24h">2</strong></div>
                </div>
            </div>

            <div className="panel">
                <div className="section-row"><h3>Nový ban</h3></div>
                <div className="tools-grid" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
                    <div className="form-group">
                        <label htmlFor="banPlayerId">ID / Identifikátor hráče</label>
                        <input type="text" id="banPlayerId" placeholder="např. 15 nebo license:..." />
                    </div>
                    <div className="form-group">
                        <label htmlFor="banReason">Důvod</label>
                        <input type="text" id="banReason" placeholder="Cheating, RDM..." />
                    </div>
                    <div className="form-group">
                        <label htmlFor="banDuration">Délka</label>
                        <select id="banDuration">
                            <option value="1h">1 hodina</option><option value="1d">1 den</option>
                            <option value="7d">7 dní</option><option value="30d">30 dní</option>
                            <option value="perm">Permanentní</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>&nbsp;</label>
                        <button type="button" className="btn btn-small btn-danger" id="btnQuickBan">Banovat</button>
                    </div>
                </div>
            </div>

            <div className="panel">
                <div className="section-row">
                    <h3>Aktivní bany</h3>
                    <input type="text" className="input-search" id="banSearchInput" placeholder="Hledat podle jména nebo identifikátoru..." />
                </div>
                <div className="table-container">
                    <table className="data-table">
                        <thead><tr><th>Hráč</th><th>Identifikátor</th><th>Důvod</th><th>Uděleno</th><th>Vyprší</th><th>Admin</th><th style={{ textAlign: "right" }}>Akce</th></tr></thead>
                        <tbody id="banList">
                            <tr>
                                <td><strong>xNoScope_Petr</strong></td><td><code>license:9f11c02...</code></td><td>Cheating (aimbot)</td><td>Dnes, 10:12</td>
                                <td><span className="badge badge-danger">Permanentní</span></td><td>Karlos</td>
                                <td className="table-actions">
                                    <button type="button" className="btn btn-small" data-action="unbanPlayer" data-id="9f11c02">Odbanovat</button>
                                    <button type="button" className="btn btn-small" data-action="editban" data-id="9f11c02">Edit</button>
                                </td>
                            </tr>
                            <tr>
                                <td><strong>Tomáš Bureš</strong></td><td><code>license:33ab910...</code></td><td>RDM opakovaně</td><td>Včera, 21:04</td>
                                <td><span className="badge badge-warning">Za 6 dní</span></td><td>David_Mod</td>
                                <td className="table-actions">
                                    <button type="button" className="btn btn-small" data-action="unbanPlayer" data-id="33ab910">Odbanovat</button>
                                    <button type="button" className="btn btn-small" data-action="editban" data-id="33ab910">Edit</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="panel">
                <div className="section-row"><h3>Aktivní varování</h3></div>
                <div className="table-container">
                    <table className="data-table">
                        <thead><tr><th>Hráč</th><th>Důvod</th><th>Počet varování</th><th>Uděleno</th><th>Admin</th><th style={{ textAlign: "right" }}>Akce</th></tr></thead>
                        <tbody id="warnList">
                            <tr>
                                <td><strong>[15] Jan Novák</strong></td><td>Nevhodné RP jednání</td>
                                <td><span className="badge badge-warning">2 / 3</span></td><td>Dnes, 09:40</td><td>David_Mod</td>
                                <td className="table-actions"><button type="button" className="btn btn-small btn-danger" data-action="clearWarn" data-id="15">Zrušit</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="k" style={{ marginTop: "0.6rem" }}>Při dosažení 3 varování je hráč automaticky navržen k dočasnému banu.</p>
            </div>
        </main>
  );
}