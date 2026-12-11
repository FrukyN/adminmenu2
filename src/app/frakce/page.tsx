export default function FrakcePage() {
  return (
    <>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Správa frakcí</h1>

      <div className="panel">
        <div className="section-row">
          <input
            type="text"
            id="frakceSearchInput"
            className="input-search"
            placeholder="id, název, typ, vlastník"
          />
          Filter:
          <select id="frakceSearchType" className="input-search2">
            <option value="none">Žádný filtr</option>
            <option value="gov">Vládní frakce</option>
            <option value="private">Soukromá frakce</option>
            <option value="noaccount">Nemá účet</option>
          </select>
        </div>

        <div className="cards" id="frakceList">
          <div className="card">
            <h3>Police Department (LSPD)</h3>
            <p>Typ: Vládní</p>
            <p>Bankovní účet: <span className="text-success">Aktivní</span></p>
            <p>Zůstatek: $1,240,500</p>
            <p>Členové: 18</p>
            <button
              className="btn btn-small btn-frakce-modal"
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
          <div className="card">
            <h3>EMS / Pillbox Hospital</h3>
            <p>Typ: Vládní</p>
            <p>Bankovní účet: <span className="text-success">Aktivní</span></p>
            <p>Zůstatek: $560,200</p>
            <p>Členové: 9</p>
            <button
              className="btn btn-small btn-frakce-modal"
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
          <div className="card">
            <h3>Bennys Motorworks</h3>
            <p>Typ: Soukromá</p>
            <p>Bankovní účet: <span className="text-danger">Neaktivní</span></p>
            <p>Zůstatek: -$12,050</p>
            <p>Členové: 2</p>
            <button
              className="btn btn-small btn-frakce-modal"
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
    </>
  );
}