export default function NastrojePage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Nástroje</h1>
      <p className="lead">Rychlé utility pro administrátory.</p>

      <div className="tools-grid">
        <div className="card">
          <h3>Vlastní Postava</h3>
          <p>Základní admin režimy pro tvoji postavu.</p>
          <div className="tools-btn-group">
            <button className="btn btn-small btn-tool" data-action="toggleNoclip">Noclip (F2)</button>
            <button className="btn btn-small btn-tool" data-action="toggleGodmode">Godmode</button>
            <button className="btn btn-small btn-tool" data-action="toggleInvis">Neviditelnost</button>
            <button className="btn btn-small btn-tool" data-action="reviveSelf">Heal / Revive</button>
          </div>
        </div>

        <div className="card">
          <h3>Vozidlo</h3>
          <p>Správa vozidla, ve kterém sedíš nebo které sleduješ.</p>
          <div className="tools-btn-group">
            <button className="btn btn-small btn-tool" data-action="repairVeh">Opravit a vyčistit</button>
            <button className="btn btn-small btn-tool" data-action="refuelVeh">Dotankovat (100%)</button>
            <button className="btn btn-small btn-tool" data-action="maxTuneVeh">Max Tuning</button>
            <button
              className="btn btn-small btn-tool btn-danger"
              data-action="deleteVeh"
              data-confirm="Opravdu chceš smazat toto vozidlo? Tuto akci nelze vzít zpět."
            >
              Smazat vozidlo
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Teleportace</h3>
          <p>Rychlé přesuny po mapě.</p>
          <div className="tools-btn-group">
            <button className="btn btn-small btn-tool" data-action="tpWaypoint">Na Waypoint</button>
            <button className="btn btn-small btn-tool" data-action="tpCoords">Na Souřadnice</button>
            <button className="btn btn-small btn-tool" data-action="tpLegion">Legion Square</button>
            <button className="btn btn-small btn-tool" data-action="tpSandy">Sandy Shores</button>
          </div>
        </div>

        <div className="card">
          <h3>Svět &amp; Synchronizace</h3>
          <p>Globální nastavení světa pro všechny.</p>
          <div className="tools-btn-group">
            <button className="btn btn-small btn-tool" data-action="wipeVehicles">
              Smazat opuštěná auta
            </button>
            <button className="btn btn-small btn-tool" data-action="wipePeds">Smazat NPC</button>
            <button className="btn btn-small btn-tool" data-action="setTimeNoon">
              Nastavit čas: 12:00
            </button>
            <button className="btn btn-small btn-tool" data-action="setTimeNight">
              Nastavit čas: 00:00
            </button>
          </div>
        </div>
      </div>
    </>
  );
}