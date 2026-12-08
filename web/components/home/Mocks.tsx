/** Coded illustrations of the kinds of systems we build. Invented details, labelled where shown. */

export function JobBoardMock() {
  return (
    <div className="mk mk-app" data-play aria-hidden="true">
      <div className="mk-side">
        <i className="on" />
        <i />
        <i />
        <i />
      </div>
      <div className="mk-main">
        <div className="mk-top">
          <b>Today</b>
          <span className="mk-live">Live</span>
        </div>
        <div className="mk-cols">
          <div>
            <span className="mk-h">Pours</span>
            <div className="mk-job" style={{ ["--d" as string]: "0s" }}>
              <b>Driveway and side path</b>
              <span>Crew B · 6am</span>
              <em className="ok">Booked</em>
            </div>
            <div className="mk-job" style={{ ["--d" as string]: ".15s" }}>
              <b>Shed slab</b>
              <span>Crew A · 7am</span>
              <em className="ok">Booked</em>
            </div>
            <div className="mk-job" style={{ ["--d" as string]: ".3s" }}>
              <b>Pool surround</b>
              <span>Thursday</span>
              <em className="warn">Pump to confirm</em>
            </div>
          </div>
          <div>
            <span className="mk-h">Timesheets</span>
            <div className="mk-ts" style={{ ["--d" as string]: ".5s" }}>
              <span>Crew A · 4 people</span>
              <em className="tick">Approved</em>
            </div>
            <div className="mk-ts" style={{ ["--d" as string]: ".7s" }}>
              <span>Crew B · 3 people</span>
              <em className="tick">Approved</em>
            </div>
            <span className="mk-h" style={{ marginTop: 14 }}>Quotes</span>
            <div className="mk-bar"><u style={{ ["--w" as string]: "72%" }} /></div>
            <div className="mk-bar"><u style={{ ["--w" as string]: "46%" }} /></div>
          </div>
        </div>
        <div className="mk-ask">
          <span>Who is free on Friday?</span>
        </div>
      </div>
    </div>
  );
}

export function ChatMock({ big = false }: { big?: boolean }) {
  return (
    <div className={`mk mk-chat${big ? " big" : ""}`} data-play aria-hidden="true">
      <div className="mk-b c" style={{ ["--d" as string]: ".1s" }}>Can someone look at a blocked drain tomorrow?</div>
      <div className="mk-b a" style={{ ["--d" as string]: ".9s" }}>Yes. I have 8am or 1pm free. Which suits?</div>
      <div className="mk-b c" style={{ ["--d" as string]: "1.7s" }}>8am please.</div>
      <div className="mk-b a" style={{ ["--d" as string]: "2.5s" }}>Booked for 8am. You will get a text when we are on the way.</div>
      <div className="mk-done" style={{ ["--d" as string]: "3.2s" }}>
        <i />
        Job added to the calendar · 9:47pm
      </div>
    </div>
  );
}

export function DashMock() {
  const bars = [38, 54, 46, 70, 62, 84, 96];
  return (
    <div className="mk mk-dash" data-play aria-hidden="true">
      <div className="mk-kpis">
        <div><span>This week</span><b>Bookings</b></div>
        <div><span>Owed</span><b>Invoices</b></div>
        <div><span>Today</span><b>Jobs</b></div>
      </div>
      <div className="mk-chart">
        {bars.map((h, i) => (
          <u key={i} style={{ ["--h" as string]: `${h}%`, ["--d" as string]: `${i * 0.08}s` }} />
        ))}
      </div>
    </div>
  );
}

export function SiteMock() {
  return (
    <div className="mk mk-site" data-play aria-hidden="true">
      <div className="mk-chrome"><i /><i /><i /><span /></div>
      <div className="mk-page">
        <div className="mk-hero"><b /><b className="s" /></div>
        <div className="mk-opts">
          <span>Small</span>
          <span className="pick">Medium</span>
          <span>Large</span>
        </div>
        <div className="mk-price">
          <span>Your price</span>
          <b>Ready</b>
        </div>
      </div>
    </div>
  );
}

export function AdMock() {
  return (
    <div className="mk mk-ad" data-play aria-hidden="true">
      <div className="mk-photo"><span>Your real photo</span></div>
      <div className="mk-lines">
        <b />
        <b className="s" />
      </div>
      <div className="mk-cta">Your words</div>
    </div>
  );
}

export function StepsLine() {
  const steps = [
    ["Walk in", "A day on site with your team."],
    ["Watch", "We find the jobs eating your week."],
    ["Build", "A first system live in about ten days."],
    ["Stay", "We run it and keep it current."],
  ];
  return (
    <ol className="hx-steps" data-play>
      {steps.map(([name, text], i) => (
        <li key={name} style={{ ["--d" as string]: `${0.2 + i * 0.35}s` }}>
          <span className="n">{i + 1}</span>
          <h3>{name}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
