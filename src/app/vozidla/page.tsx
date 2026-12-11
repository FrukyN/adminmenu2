export default function VozidlaPage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Správa vozidel</h1>

      <div className="panel">
        <div className="section-row">
          <input
            type="text"
            id="vehicleSearchInput"
            className="input-search"
            placeholder="id, plate, vin, owner, model"
          />
          Filter:
          <select id="vehicleSearchType" className="input-search2">
            <option value="none">Žádný filtr</option>
            <option value="stored">V garáži</option>
            <option value="outside">Zaparkované ve světě</option>
            <option value="impounded">V depu</option>
          </select>
        </div>

        <div className="cards" id="vehicleList">
          <div className="card">
            <h3>Karin Sultan Classic</h3>
            <p>SPZ: <code>3ABC123</code></p>
            <p>VIN: 1FTAX1EF0...</p>
            <p>Majitel: Karel Cigan [15]</p>
            <p>Stav: <span className="badge badge-success">Zaparkované ve světě</span></p>
            <button
              className="btn btn-small btn-vehicle-modal"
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

          <div className="card">
            <h3>Vapid Police Cruiser</h3>
            <p>SPZ: <code>POLICE01</code></p>
            <p>VIN: 2GT4X9EF3...</p>
            <p>Majitel: Frakce - Police</p>
            <p>Stav: <span className="badge badge-accent">V garáži</span></p>
            <button
              className="btn btn-small btn-vehicle-modal"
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

          <div className="card">
            <h3>Bravado Buffalo</h3>
            <p>SPZ: <code>7XKD991</code></p>
            <p>VIN: 9HT2M4KP1...</p>
            <p>Majitel: Marek Podnikatel</p>
            <p>Stav: <span className="badge badge-danger">V depu (nezaplaceno)</span></p>
            <button
              className="btn btn-small btn-vehicle-modal"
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
    </>
  );
}