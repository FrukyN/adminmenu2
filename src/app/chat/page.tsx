export default function ChatPage() {
  return (
    <div>
      <div className="tag js-whoami">Přihlášen jako: …</div>
      <h1>Serverový Chat</h1>
      <p className="lead">Globální hlášení, admin chat a moderace chatu.</p>

      <div className="panel">
        <div className="section-row">
          <div className="chat-channels"></div>
          <div className="actions" style={{ margin: 0 }}>
            <button
              className="btn btn-small btn-danger"
              data-action="clearServerChat"
              data-confirm="Vyčistit herní chat pro všechny hráče na serveru?"
            >
              Vyčistit chat pro všechny
            </button>
          </div>
        </div>

        <div className="chat-container" style={{ height: 380 }}>
          <div className="chat-messages" id="adminStaffChat">
            <div className="msg system">
              Vítej v zabezpečeném admin chatu. Zprávy jsou logovány.
            </div>
            <div className="msg admin">
              <strong>[Admin] Lukas:</strong> Máme na náměstí hlášený VDM, může se na to někdo podívat?
            </div>
            <div className="msg admin">
              <strong>[Mod] Honza:</strong> Jedu tam v neviditelnosti, beru to.
            </div>
            <div className="msg player">
              <strong>[Já]:</strong> dasdjkasd hjasdkjhahjksd
            </div>
          </div>
          <div className="chat-input-area">
            <input
              type="text"
              id="staffChatInput"
              placeholder="Napsat do staff chatu..."
            />
            <button className="btn btn-small" id="sendStaffChatBtn">
              Odeslat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}