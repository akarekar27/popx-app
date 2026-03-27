import { useState } from "react";

const SCREENS = { WELCOME: "welcome", LOGIN: "login", REGISTER: "register", ACCOUNT: "account" };

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Nunito', sans-serif; background: #dde0ea; display: flex; justify-content: center; align-items: center; min-height: 100vh; }

  .phone {
    width: 390px; min-height: 780px; background: #f7f8fa;
    border-radius: 36px; box-shadow: 0 32px 80px rgba(0,0,0,0.22);
    overflow: hidden; display: flex; flex-direction: column;
  }

  .welcome-screen {
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 48px 32px 56px; min-height: 780px; background: #f7f8fa;
  }
  .welcome-title { font-size: 30px; font-weight: 900; color: #111; margin-bottom: 14px; line-height: 1.15; }
  .welcome-sub { font-size: 14.5px; color: #aaa; line-height: 1.65; margin-bottom: 42px; font-weight: 500; }

  .btn-purple {
    width: 100%; padding: 16px; background: #6c3fd5; color: #fff;
    font-size: 15px; font-weight: 800; border: none; border-radius: 10px;
    cursor: pointer; margin-bottom: 14px; font-family: 'Nunito', sans-serif;
    transition: background 0.18s, transform 0.1s; letter-spacing: 0.2px;
  }
  .btn-purple:hover { background: #5830bb; transform: translateY(-1px); }
  .btn-purple:active { transform: translateY(0); }

  .btn-light {
    width: 100%; padding: 16px; background: #c9b8f0; color: #2d1e5a;
    font-size: 15px; font-weight: 800; border: none; border-radius: 10px;
    cursor: pointer; font-family: 'Nunito', sans-serif;
    transition: background 0.18s, transform 0.1s;
  }
  .btn-light:hover { background: #b8a5e6; transform: translateY(-1px); }

  .auth-screen {
    padding: 44px 28px 36px; min-height: 780px;
    background: #f7f8fa; display: flex; flex-direction: column;
  }
  .auth-title { font-size: 26px; font-weight: 900; color: #111; margin-bottom: 10px; line-height: 1.2; }
  .auth-sub { font-size: 13.5px; color: #aaa; margin-bottom: 32px; line-height: 1.6; font-weight: 500; }

  .field { position: relative; margin-bottom: 18px; }
  .field input {
    width: 100%; padding: 18px 14px 10px; border: 1.5px solid #ddd;
    border-radius: 8px; font-size: 14px; font-family: 'Nunito', sans-serif;
    background: #fff; color: #222; outline: none;
    transition: border-color 0.2s; font-weight: 600;
  }
  .field input:focus { border-color: #6c3fd5; }
  .field input.error-border { border-color: #e05555; }
  .field label {
    position: absolute; top: -9px; left: 12px; background: #fff;
    padding: 0 4px; font-size: 11.5px; font-weight: 800;
    color: #6c3fd5; font-family: 'Nunito', sans-serif; letter-spacing: 0.2px;
  }
  .field-error { font-size: 11px; color: #e05555; font-weight: 700; margin-top: 4px; padding-left: 4px; }

  .radio-group { margin-bottom: 28px; }
  .radio-label-text { font-size: 13px; font-weight: 800; color: #333; margin-bottom: 10px; }
  .radio-label-text span { color: #6c3fd5; }
  .radio-options { display: flex; gap: 28px; align-items: center; }
  .radio-option { display: flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 700; color: #333; cursor: pointer; }
  .radio-option input[type="radio"] { accent-color: #6c3fd5; width: 18px; height: 18px; cursor: pointer; }

  .btn-login {
    width: 100%; padding: 16px; background: #ccc; color: #fff;
    font-size: 15px; font-weight: 800; border: none; border-radius: 10px;
    cursor: not-allowed; font-family: 'Nunito', sans-serif; margin-top: auto;
    transition: background 0.2s, transform 0.1s;
  }
  .btn-login.active { background: #6c3fd5; cursor: pointer; }
  .btn-login.active:hover { background: #5830bb; transform: translateY(-1px); }

  .back-btn {
    background: none; border: none; cursor: pointer; color: #6c3fd5;
    font-size: 13px; font-weight: 800; font-family: 'Nunito', sans-serif;
    display: flex; align-items: center; gap: 4px; padding: 0;
  }
  .back-btn:hover { opacity: 0.7; }

  /* ACCOUNT */
  .account-screen { background: #fff; min-height: 780px; display: flex; flex-direction: column; }

  .acct-topbar { padding: 28px 24px 20px; border-bottom: 1.5px solid #f0f0f0; }
  .acct-topbar-title { font-size: 17px; font-weight: 900; color: #111; margin-bottom: 20px; }

  .acct-profile { display: flex; align-items: center; gap: 16px; }

  .avatar-circle {
    width: 64px; height: 64px; border-radius: 50%;
    background: linear-gradient(135deg, #6c3fd5, #a87cf3);
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; font-weight: 900; color: #fff;
    flex-shrink: 0; position: relative; letter-spacing: 1px; user-select: none;
  }
  .avatar-cam {
    position: absolute; bottom: -2px; right: -4px;
    width: 22px; height: 22px; background: #6c3fd5; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; border: 2.5px solid #fff;
  }
  .avatar-cam svg { width: 11px; height: 11px; fill: #fff; }

  .acct-name { font-size: 15.5px; font-weight: 900; color: #111; margin-bottom: 3px; }
  .acct-email { font-size: 12.5px; font-weight: 600; color: #888; }

  .acct-divider { height: 1.5px; background: #f0f0f0; }

  .acct-body { padding: 24px 24px 0; display: flex; flex-direction: column; gap: 20px; }

  .info-card {
    background: #faf9ff; border: 1.5px solid #ede7ff;
    border-radius: 10px; padding: 14px 16px;
    display: flex; flex-direction: column; gap: 4px;
  }
  .info-label { font-size: 10.5px; font-weight: 800; color: #6c3fd5; letter-spacing: 0.7px; text-transform: uppercase; }
  .info-value { font-size: 14px; font-weight: 700; color: #1a1a1a; }
  .info-value.muted { color: #bbb; font-weight: 600; font-style: italic; }

  .badge-yes { display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px; background: #e8f9ee; color: #1e8a44; font-size: 12px; font-weight: 800; border-radius: 20px; }
  .badge-no  { display: inline-flex; align-items: center; gap: 5px; padding: 4px 11px; background: #fdecea; color: #c0392b; font-size: 12px; font-weight: 800; border-radius: 20px; }

  .acct-footer { margin-top: auto; padding: 20px 24px; border-top: 1.5px solid #f0f0f0; }

  .fade-in { animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
`;

function initials(name) {
  if (!name) return "?";
  return name.trim().split(" ").filter(Boolean).map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

/* ── WELCOME ── */
function WelcomeScreen({ navigate }) {
  return (
    <div className="welcome-screen fade-in">
      <h1 className="welcome-title">Welcome to PopX</h1>
      <p className="welcome-sub">Lorem ipsum dolor sit amet,<br />consectetur adipisicing elit,</p>
      <button className="btn-purple" onClick={() => navigate(SCREENS.REGISTER)}>Create Account</button>
      <button className="btn-light"  onClick={() => navigate(SCREENS.LOGIN)}>Already Registered? Login</button>
    </div>
  );
}

/* ── LOGIN ── */
function LoginScreen({ navigate, setUser }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched]   = useState({});

  const active = email.trim() && password.trim();

  function handleLogin() {
    if (!active) return;
    setUser({ name: email.split("@")[0], email, phone: "", company: "", agency: "" });
    navigate(SCREENS.ACCOUNT);
  }

  return (
    <div className="auth-screen fade-in">
      <button className="back-btn" style={{ marginBottom: 28 }} onClick={() => navigate(SCREENS.WELCOME)}>← Back</button>
      <h1 className="auth-title">Signin to your PopX account</h1>
      <p className="auth-sub">Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,</p>

      <div className="field">
        <label>Email Address</label>
        <input type="email" placeholder="Enter email address" value={email}
          className={touched.email && !email ? "error-border" : ""}
          onChange={e => setEmail(e.target.value)}
          onBlur={() => setTouched(t => ({ ...t, email: true }))} />
        {touched.email && !email && <div className="field-error">Email is required</div>}
      </div>

      <div className="field">
        <label>Password</label>
        <input type="password" placeholder="Enter password" value={password}
          className={touched.password && !password ? "error-border" : ""}
          onChange={e => setPassword(e.target.value)}
          onBlur={() => setTouched(t => ({ ...t, password: true }))} />
        {touched.password && !password && <div className="field-error">Password is required</div>}
      </div>

      <button className={`btn-login${active ? " active" : ""}`} onClick={handleLogin}>Login</button>
    </div>
  );
}

/* ── REGISTER ── */
function RegisterScreen({ navigate, setUser }) {
  const [form, setForm]       = useState({ name: "", phone: "", email: "", password: "", company: "", agency: "" });
  const [touched, setTouched] = useState({});

  const set   = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const touch = k => () => setTouched(t => ({ ...t, [k]: true }));
  const err   = k => touched[k] && !form[k].trim();

  const required = ["name", "phone", "email", "password", "agency"];
  const isValid  = required.every(k => form[k].trim());

  function handleCreate() {
    if (!isValid) {
      setTouched(Object.fromEntries(required.map(k => [k, true])));
      return;
    }
    setUser({ name: form.name, email: form.email, phone: form.phone, company: form.company, agency: form.agency });
    navigate(SCREENS.ACCOUNT);
  }

  return (
    <div className="auth-screen fade-in" style={{ justifyContent: "flex-start" }}>
      <button className="back-btn" style={{ marginBottom: 28 }} onClick={() => navigate(SCREENS.WELCOME)}>← Back</button>
      <h1 className="auth-title" style={{ maxWidth: "100%", marginBottom: 28 }}>Create your<br />PopX account</h1>

      <div className="field">
        <label>Full Name <span style={{ color: "#6c3fd5" }}>*</span></label>
        <input placeholder="John Doe" value={form.name} className={err("name") ? "error-border" : ""} onChange={set("name")} onBlur={touch("name")} />
        {err("name") && <div className="field-error">Full name is required</div>}
      </div>

      <div className="field">
        <label>Phone number <span style={{ color: "#6c3fd5" }}>*</span></label>
        <input placeholder="+91 99999 00000" value={form.phone} className={err("phone") ? "error-border" : ""} onChange={set("phone")} onBlur={touch("phone")} />
        {err("phone") && <div className="field-error">Phone number is required</div>}
      </div>

      <div className="field">
        <label>Email address <span style={{ color: "#6c3fd5" }}>*</span></label>
        <input type="email" placeholder="you@email.com" value={form.email} className={err("email") ? "error-border" : ""} onChange={set("email")} onBlur={touch("email")} />
        {err("email") && <div className="field-error">Email is required</div>}
      </div>

      <div className="field">
        <label>Password <span style={{ color: "#6c3fd5" }}>*</span></label>
        <input type="password" placeholder="••••••••" value={form.password} className={err("password") ? "error-border" : ""} onChange={set("password")} onBlur={touch("password")} />
        {err("password") && <div className="field-error">Password is required</div>}
      </div>

      <div className="field">
        <label>Company name</label>
        <input placeholder="Acme Inc. (optional)" value={form.company} onChange={set("company")} />
      </div>

      <div className="radio-group">
        <p className="radio-label-text">Are you an Agency? <span>*</span></p>
        {err("agency") && <div className="field-error" style={{ marginBottom: 8 }}>Please select an option</div>}
        <div className="radio-options">
          <label className="radio-option">
            <input type="radio" name="agency" value="Yes" checked={form.agency === "Yes"} onChange={set("agency")} /> Yes
          </label>
          <label className="radio-option">
            <input type="radio" name="agency" value="No" checked={form.agency === "No"} onChange={set("agency")} /> No
          </label>
        </div>
      </div>

      <button className="btn-purple" onClick={handleCreate}>Create Account</button>
    </div>
  );
}

/* ── ACCOUNT SETTINGS ── */
function AccountScreen({ navigate, user }) {
  const name  = user?.name  || "User";
  const email = user?.email || "—";

  return (
    <div className="account-screen fade-in">
      <div className="acct-topbar">
        <p className="acct-topbar-title">Account Settings</p>
        <div className="acct-profile">
          <div className="avatar-circle">
            {initials(name)}
            <div className="avatar-cam">
              <svg viewBox="0 0 24 24"><path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm7-10.4h-1.5l-1.7-2H8.2L6.5 4.8H5A2.8 2.8 0 0 0 2.2 7.6v9.6A2.8 2.8 0 0 0 5 20h14a2.8 2.8 0 0 0 2.8-2.8V7.6A2.8 2.8 0 0 0 19 4.8z" /></svg>
            </div>
          </div>
          <div>
            <p className="acct-name">{name}</p>
            <p className="acct-email">{email}</p>
          </div>
        </div>
      </div>

      <div className="acct-divider" />

      <div className="acct-body">
        <div className="info-card">
          <span className="info-label">Full Name</span>
          <span className="info-value">{name}</span>
        </div>

        <div className="info-card">
          <span className="info-label">Email Address</span>
          <span className="info-value">{email}</span>
        </div>

        {user?.phone ? (
          <div className="info-card">
            <span className="info-label">Phone Number</span>
            <span className="info-value">{user.phone}</span>
          </div>
        ) : null}

        <div className="info-card">
          <span className="info-label">Company</span>
          {user?.company
            ? <span className="info-value">{user.company}</span>
            : <span className="info-value muted">Not provided</span>}
        </div>

        {user?.agency && (
          <div className="info-card">
            <span className="info-label">Agency Account</span>
            {user.agency === "Yes"
              ? <span className="badge-yes">✓ Yes, Agency</span>
              : <span className="badge-no">✗ Not an Agency</span>}
          </div>
        )}
      </div>

      <div className="acct-footer">
        <button className="back-btn" onClick={() => navigate(SCREENS.WELCOME)}>← Back to Home</button>
      </div>
    </div>
  );
}

/* ── ROOT ── */
export default function PopXApp() {
  const [screen, setScreen] = useState(SCREENS.WELCOME);
  const [user, setUser]     = useState(null);

  return (
    <>
      <style>{styles}</style>
      <div className="phone">
        {screen === SCREENS.WELCOME  && <WelcomeScreen navigate={setScreen} />}
        {screen === SCREENS.LOGIN    && <LoginScreen    navigate={setScreen} setUser={setUser} />}
        {screen === SCREENS.REGISTER && <RegisterScreen navigate={setScreen} setUser={setUser} />}
        {screen === SCREENS.ACCOUNT  && <AccountScreen  navigate={setScreen} user={user} />}
      </div>
    </>
  );
}
