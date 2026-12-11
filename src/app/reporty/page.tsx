export default function ReportyPage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <div className="section-row" style={{ marginBottom: "0.4rem" }}>
        <h1 style={{ marginBottom: 0 }}>Aktivní Reporty</h1>
        <button className="btn btn-small" id="btnCreateReport">+ Zapsat manuální report</button>
      </div>
      <p className="lead">
        Žádosti o pomoc od hráčů na serveru. Aktuálně čeká:{" "}
        <strong id="reportsPendingCount">2</strong>
      </p>

      <div className="panel">
        <div className="report-list" id="reportsList">
          <div className="card report-item" id="report-1042">
            <div className="report-header">
              <div>
                <span className="badge badge-danger">#1042 - RDM / Trolling</span>
                <h3 style={{ marginTop: "0.3rem" }}>Někdo mě zabil v nemocnici beze slova</h3>
                <p className="report-meta">Hráč: <strong>Pavel S. (ID: 8)</strong> | Před 3 minutami</p>
              </div>
              <div className="report-actions">
                <button className="btn btn-small" data-action="gotoReportPlayer" data-id="8">Přejít k hráči</button>
                <button className="btn btn-small btn-ghost" data-action="openReportChat" data-id="1042" data-name="Pavel S.">Otevřít Chat</button>
                <button className="btn btn-small2" data-action="gotoReportLocation" data-id="1042">Převzít</button>
                <button className="btn btn-small btn-danger" data-action="closeReport" data-id="1042">Uzavřít</button>
              </div>
            </div>
          </div>

          <div className="card report-item" id="report-1041">
            <div className="report-header">
              <div>
                <span className="badge badge-warning">#1041 - Zaseknuté vozidlo</span>
                <h3 style={{ marginTop: "0.3rem" }}>Propůjčil jsem se pod texturu u tunelu</h3>
                <p className="report-meta">Hráč: <strong>Marek K. (ID: 19)</strong> | Před 9 minutami</p>
              </div>
              <div className="report-actions">
                <button className="btn btn-small" data-action="gotoReportPlayer" data-id="19">Přejít k hráči</button>
                <button className="btn btn-small btn-ghost" data-action="openReportChat" data-id="1041" data-name="Marek K.">Otevřít Chat</button>
                <button className="btn btn-small2" data-action="gotoReportLocation" data-id="1041">Převzít</button>
                <button className="btn btn-small btn-danger" data-action="closeReport" data-id="1041">Uzavřít</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}