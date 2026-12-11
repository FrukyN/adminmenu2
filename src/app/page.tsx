import Link from 'next/link';
import { navItems } from '../components/navigation';

export default function DashboardPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Dashboard</h1>
      <p className="lead text-muted mb-4">
        Živý přehled serveru a administrátorských statistik.
      </p>

      {/* První řada statistik */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">Online</div>
              <div className="fs-4 fw-bold" id="statOnlinePlayers">24 / 64</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">Aktivní Admini</div>
              <div className="fs-4 fw-bold" id="statActiveAdmins">2</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">Čekající Reporty</div>
              <div className="fs-4 fw-bold text-danger" id="statPendingReports">3</div>
            </div>
          </div>
        </div>
      </div>

      {/* Druhá řada statistik */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">Server status</div>
              <div className="fs-4 fw-bold text-success" id="statStatus">Online</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">Uptime</div>
              <div className="fs-4 fw-bold" id="statUptime">1 day, 2 hours</div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body">
              <div className="text-muted small text-uppercase mb-1">Další restart</div>
              <div className="fs-4 fw-bold" id="statNextRestart">1 hour</div>
            </div>
          </div>
        </div>
      </div>

      {/* Akční tlačítka */}
      <div className="d-flex flex-wrap gap-2">
        <button
          type="button"
          className="btn btn-danger"
          data-action="offserver"
          data-confirm="Opravdu chceš vypnout server pro všechny hráče?"
        >
          Vypnout server
        </button>
        <button
          type="button"
          className="btn btn-warning"
          data-action="restartWarning"
          data-confirm="Odeslat všem hráčům varování o blížícím se restartu?"
        >
          Restart serveru
        </button>
        <button
          type="button"
          className="btn btn-danger"
          data-action="kickAll"
          data-confirm="Opravdu chceš vyhodit VŠECHNY hráče ze serveru?"
        >
          Vyhodit všechny hráče
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          id="btnSendAnnouncement"
          data-action="sendAnnouncement"
        >
          Odeslat oznámení
        </button>
        <button
          type="button"
          className="btn btn-outline-secondary"
          id="btnPlannedrestart"
          data-action="plannedrestart"
        >
          Naplánovat restart
        </button>
      </div>
    </div>
  );
}