export default function ChatPage() {
  return (
    <div className="container py-4">
      <div className="mb-2">
        <span className="badge bg-secondary js-whoami">
          Přihlášen jako: …
        </span>
      </div>

      <h1 className="display-5 fw-bold">Serverový Chat</h1>
      <p className="lead text-muted mb-4">
        Globální hlášení, admin chat a moderace chatu.
      </p>

      {/* Hlavní panel chatu */}
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Horní lišta s kanály a akcí pro vyčištění chatu */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div className="chat-channels d-flex flex-wrap gap-2"></div>

            <div>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                data-action="clearServerChat"
                data-confirm="Vyčistit herní chat pro všechny hráče na serveru?"
              >
                Vyčistit chat pro všechny
              </button>
            </div>
          </div>

          {/* Okno zpráv s pevnou výškou a posuvníkem */}
          <div
            className="border rounded p-3 mb-3 d-flex flex-column gap-2 overflow-auto bg-body-tertiary"
            style={{ height: "380px" }}
            id="adminStaffChat"
          >
            {/* Systémová zpráva */}
            <div className="alert alert-secondary py-2 px-3 mb-0 small text-center">
              Vítej v zabezpečeném admin chatu. Zprávy jsou logovány.
            </div>

            {/* Zpráva od Admina */}
            <div className="p-2 px-3 rounded border bg-body align-self-start" style={{ maxWidth: "85%" }}>
              <strong className="text-danger">[Admin] Lukas:</strong> Máme na
              náměstí hlášený VDM, může se na to někdo podívat?
            </div>

            {/* Zpráva od Moderátora */}
            <div className="p-2 px-3 rounded border bg-body align-self-start" style={{ maxWidth: "85%" }}>
              <strong className="text-warning">[Mod] Honza:</strong> Jedu tam v
              neviditelnosti, beru to.
            </div>

            {/* Vlastní zpráva */}
            <div className="p-2 px-3 rounded bg-primary text-white align-self-end" style={{ maxWidth: "85%" }}>
              <strong>[Já]:</strong> dasdjkasd hjasdkjhahjksd
            </div>
          </div>

          {/* Odesílací lišta */}
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              id="staffChatInput"
              placeholder="Napsat do staff chatu..."
            />
            <button
              type="button"
              className="btn btn-primary"
              id="sendStaffChatBtn"
            >
              Odeslat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}