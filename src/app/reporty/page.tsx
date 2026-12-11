export default function ReportyPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      {/* Hlavička stránky s tlačítkem pro manuální report */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <h1 className="display-5 fw-bold mb-0">Aktivní Reporty</h1>
        <button
          type="button"
          className="btn btn-primary"
          id="btnCreateReport"
        >
          + Zapsat manuální report
        </button>
      </div>

      <p className="lead text-muted mb-4">
        Žádosti o pomoc od hráčů na serveru. Aktuálně čeká:{" "}
        <strong className="text-body" id="reportsPendingCount">
          2
        </strong>
      </p>

      {/* Panel se seznamem reportů */}
      <div className="card shadow-sm">
        <div className="card-body">
          <div className="d-flex flex-column gap-3" id="reportsList">
            {/* Report #1042 */}
            <div className="card border" id="report-1042">
              <div className="card-body">
                <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
                  <div>
                    <span className="badge bg-danger mb-2">
                      #1042 - RDM / Trolling
                    </span>
                    <h3 className="h5 fw-bold mb-1">
                      Někdo mě zabil v nemocnici beze slova
                    </h3>
                    <p className="text-muted small mb-0">
                      Hráč: <strong className="text-body">Pavel S. (ID: 8)</strong>{" "}
                      | Před 3 minutami
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      data-action="gotoReportPlayer"
                      data-id="8"
                    >
                      Přejít k hráči
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      data-action="openReportChat"
                      data-id="1042"
                      data-name="Pavel S."
                    >
                      Otevřít Chat
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-success"
                      data-action="gotoReportLocation"
                      data-id="1042"
                    >
                      Převzít
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      data-action="closeReport"
                      data-id="1042"
                    >
                      Uzavřít
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Report #1041 */}
            <div className="card border" id="report-1041">
              <div className="card-body">
                <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
                  <div>
                    <span className="badge bg-warning text-dark mb-2">
                      #1041 - Zaseknuté vozidlo
                    </span>
                    <h3 className="h5 fw-bold mb-1">
                      Propůjčil jsem se pod texturu u tunelu
                    </h3>
                    <p className="text-muted small mb-0">
                      Hráč: <strong className="text-body">Marek K. (ID: 19)</strong>{" "}
                      | Před 9 minutami
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 flex-shrink-0">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      data-action="gotoReportPlayer"
                      data-id="19"
                    >
                      Přejít k hráči
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      data-action="openReportChat"
                      data-id="1041"
                      data-name="Marek K."
                    >
                      Otevřít Chat
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-success"
                      data-action="gotoReportLocation"
                      data-id="1041"
                    >
                      Převzít
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      data-action="closeReport"
                      data-id="1041"
                    >
                      Uzavřít
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}