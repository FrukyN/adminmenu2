import Link from 'next/link';
import { navItems } from '../components/navigation';

export default function DashboardPage() {
  return (
    <>  
    <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Dashboard</h1>
      <p className="lead">Živý přehled serveru a administrátorských statistik.</p>

      <div className="panel">
        <div className="status-grid">
          <div className="panel-status">
            <span className="k">Online</span>
            <strong id="statOnlinePlayers">24 / 64</strong>
          </div>
          <div className="panel-status">
            <span className="k">Aktivní Admini</span>
            <strong id="statActiveAdmins">2</strong>
          </div>
          <div className="panel-status">
            <span className="k">Čekající Reporty</span>
            <strong className="text-danger" id="statPendingReports">3</strong>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="status-grid">
          <div className="panel-status">
            <span className="k">Server status</span>
            <strong id="statStatus">Online</strong>
          </div>
          <div className="panel-status">
            <span className="k">Uptime</span>
            <strong id="statUptime">1 day, 2 hours</strong>
          </div>
          <div className="panel-status">
            <span className="k">Další restart</span>
            <strong id="statNextRestart">1 hour</strong>
          </div>
        </div>
      </div>

      <div className="actions">
        <button
          className="btn btn-danger"
          data-action="offserver"
          data-confirm="Opravdu chceš vypnout server pro všechny hráče?"
        >
          Vypnout server
        </button>
        <button
          className="btn btn-danger"
          data-action="restartWarning"
          data-confirm="Odeslat všem hráčům varování o blížícím se restartu?"
        >
          Restart serveru
        </button>
        <button
          className="btn btn-danger"
          data-action="kickAll"
          data-confirm="Opravdu chceš vyhodit VŠECHNY hráče ze serveru?"
        >
          Vyhodit všechny hráče
        </button>
        <button
          className="btn btn-ghost"
          id="btnSendAnnouncement"
          data-action="sendAnnouncement"
        >
          Odeslat oznámení
        </button>
        <button
          className="btn btn-ghost"
          id="btnPlannedrestart"
          data-action="plannedrestart"
        >
          Naplánovat restart
        </button>
      </div>
    </> 
  );
}
