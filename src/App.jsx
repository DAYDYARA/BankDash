import { useMemo, useState } from "react";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: "fa-house" },
  { id: "transactions", label: "Transactions", icon: "fa-money-bill-transfer" },
  { id: "accounts", label: "Accounts", icon: "fa-user" },
  { id: "investments", label: "Investments", icon: "fa-chart-simple" },
  { id: "credit-cards", label: "Credit Cards", icon: "fa-credit-card", regular: true },
  { id: "loans", label: "Loans", icon: "fa-sack-dollar" },
  { id: "services", label: "Services", icon: "fa-screwdriver-wrench" },
  { id: "my-privileges", label: "My Privileges", icon: "fa-lightbulb", regular: true },
  { id: "settings", label: "Setting", icon: "fa-gear" },
];

const transactions = [
  ["Spotify Subscription", "#12548796", "Shopping", "1234 ****", "28 Jan, 12:30 AM", -2500],
  ["Freepik Sales", "#12548796", "Transfer", "1234 ****", "25 Jan, 10:40 PM", 750],
  ["Mobile Service", "#12548796", "Service", "1234 ****", "20 Jan, 10:40 PM", -150],
  ["Wilson", "#12548796", "Transfer", "1234 ****", "15 Jan, 03:29 PM", -1050],
  ["Emily", "#12548796", "Transfer", "1234 ****", "14 Jan, 10:40 PM", 840],
];

const accountRows = [
  ["Spotify Subscription", "25 Jan 2021", "Shopping", "1234 ****", "Pending", -150, "fa-arrows-rotate", "mint"],
  ["Mobile Service", "25 Jan 2021", "Service", "1234 ****", "Completed", -340, "fa-screwdriver-wrench", "blue"],
  ["Emily Wilson", "25 Jan 2021", "Transfer", "1234 ****", "Completed", 780, "fa-user", "pink"],
];

function money(value) {
  return `${value > 0 ? "+" : "-"}$${Math.abs(value).toLocaleString("en-US")}`;
}

export default function App() {
  const [activePage, setActivePage] = useState("transactions");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState("");

  const page = menuItems.find((item) => item.id === activePage) ?? menuItems[1];

  function openPage(pageId) {
    setActivePage(pageId);
    setSidebarOpen(false);
  }

  function notify(message) {
    setToast(message);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 2200);
  }

  return (
    <div className="app">
      <Sidebar
        activePage={activePage}
        isOpen={sidebarOpen}
        onNavigate={openPage}
      />

      {sidebarOpen && <button className="scrim" onClick={() => setSidebarOpen(false)} />}

      <main className="main">
        <Topbar
          title={page.label}
          onOpenMenu={() => setSidebarOpen(true)}
          onOpenSettings={() => openPage("settings")}
          onNotify={() => notify("You have 3 new notifications.")}
        />

        <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>

        {activePage === "transactions" && <Transactions onToast={notify} />}
        {activePage === "accounts" && <Accounts onNavigate={openPage} />}
        {activePage === "settings" && <Settings onToast={notify} />}
        {!["transactions", "accounts", "settings"].includes(activePage) && (
          <EmptyPage item={page} />
        )}
      </main>
    </div>
  );
}

function Sidebar({ activePage, isOpen, onNavigate }) {
  return (
    <aside className={`sidebar ${isOpen ? "active" : ""}`}>
      <button className="logo" onClick={() => onNavigate("transactions")}>
        <span className="logo-icon">
          <i className="fa-regular fa-credit-card" />
        </span>
        <span>{activePage === "settings" ? "Bankku." : "BankDash."}</span>
      </button>

      <nav className="menu" aria-label="Main navigation">
        {menuItems.map((item) => (
          <button
            className={`menu-item ${activePage === item.id ? "active" : ""}`}
            key={item.id}
            onClick={() => onNavigate(item.id)}
            type="button"
          >
            <i className={`${item.regular ? "fa-regular" : "fa-solid"} ${item.icon}`} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

function Topbar({ title, onOpenMenu, onOpenSettings, onNotify }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-btn menu-toggle" onClick={onOpenMenu} type="button">
          <i className="fa-solid fa-bars" />
        </button>
        <h1>{title}</h1>
      </div>

      <div className="topbar-right">
        <label className="search-box">
          <i className="fa-solid fa-magnifying-glass" />
          <input type="search" placeholder="Search for something" />
        </label>
        <button className="icon-btn" onClick={onOpenSettings} type="button">
          <i className="fa-solid fa-gear" />
        </button>
        <button className="icon-btn notify-btn" onClick={onNotify} type="button">
          <i className="fa-regular fa-bell" />
          <span />
        </button>
        <img className="avatar" src="https://i.pravatar.cc/100?img=32" alt="Profile" />
      </div>
    </header>
  );
}

function Transactions({ onToast }) {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return transactions.filter((row) => {
      if (filter === "income") return row[5] > 0;
      if (filter === "expense") return row[5] < 0;
      return true;
    });
  }, [filter]);

  return (
    <section className="page">
      <div className="transaction-grid">
        <article className="section-card cards-area">
          <div className="section-title">
            <h2>My Cards</h2>
            <button className="link-btn" onClick={() => onToast("New card form is ready.")}>
              + Add Card
            </button>
          </div>
          <div className="cards-row">
            <BankCard variant="primary" holder="Eddy Cusuma" balance="$5,756" />
            <BankCard holder="Eddy Cusuma" balance="$5,756" />
          </div>
        </article>

        <article className="section-card expense-card">
          <div className="section-title">
            <h2>My Expense</h2>
          </div>
          <div className="expense-chart">
            {["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"].map((month, index) => (
              <div className={month === "Dec" ? "active" : ""} key={month}>
                <span style={{ height: [78, 118, 82, 57, 134, 80][index] }} />
                <small>{month}</small>
              </div>
            ))}
          </div>
        </article>
      </div>

      <article className="table-card">
        <h2>Recent Transactions</h2>
        <div className="tabs">
          {[
            ["all", "All Transactions"],
            ["income", "Income"],
            ["expense", "Expense"],
          ].map(([id, label]) => (
            <button
              className={`tab ${filter === id ? "active" : ""}`}
              key={id}
              onClick={() => {
                setFilter(id);
                setPage(1);
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>Card</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={`${row[0]}-${row[4]}`}>
                  <td>
                    <span className="description">
                      <i className={`fa-solid ${row[5] > 0 ? "fa-arrow-down" : "fa-arrow-up"}`} />
                      {row[0]}
                    </span>
                  </td>
                  <td>{row[1]}</td>
                  <td>{row[2]}</td>
                  <td>{row[3]}</td>
                  <td>{row[4]}</td>
                  <td className={row[5] > 0 ? "amount plus" : "amount minus"}>{money(row[5])}</td>
                  <td>
                    <button className="download-btn" onClick={() => onToast("Receipt downloaded successfully.")}>
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <button onClick={() => setPage(Math.max(1, page - 1))}>Previous</button>
          {[1, 2, 3, 4].map((item) => (
            <button className={page === item ? "active" : ""} key={item} onClick={() => setPage(item)}>
              {item}
            </button>
          ))}
          <button onClick={() => setPage(Math.min(4, page + 1))}>Next</button>
        </div>
      </article>
    </section>
  );
}

function BankCard({ variant = "secondary", holder, balance }) {
  return (
    <div className={`bank-card ${variant}`}>
      <div className="card-top">
        <div>
          <p>Balance</p>
          <h3>{balance}</h3>
        </div>
        <i className="fa-solid fa-sim-card chip-icon" />
      </div>
      <div className="card-info">
        <p>
          <span>CARD HOLDER</span>
          {holder}
        </p>
        <p>
          <span>VALID THRU</span>
          12/22
        </p>
      </div>
      <div className="card-number">
        <strong>3778 **** **** 1234</strong>
        <span />
      </div>
    </div>
  );
}

function Accounts({ onNavigate }) {
  return (
    <section className="page">
      <div className="stats-grid">
        <Stat icon="fa-sack-dollar" tone="yellow" label="My Balance" value="$12,750" />
        <Stat icon="fa-hand-holding-dollar" tone="blue" label="Income" value="$5,600" />
        <Stat icon="fa-file-invoice-dollar" tone="pink" label="Expense" value="$3,460" />
        <Stat icon="fa-coins" tone="mint" label="Total Saving" value="$7,920" />
      </div>

      <div className="account-grid">
        <div className="account-main">
          <article className="section-card">
            <h2>Last Transaction</h2>
            <div className="account-list">
              {accountRows.map((row) => (
                <div className="account-row" key={row[0]}>
                  <div className="row-title">
                    <span className={`circle ${row[7]}`}>
                      <i className={`fa-solid ${row[6]}`} />
                    </span>
                    <p>
                      <strong>{row[0]}</strong>
                      <small>{row[1]}</small>
                    </p>
                  </div>
                  <span>{row[2]}</span>
                  <span>{row[3]}</span>
                  <span>{row[4]}</span>
                  <strong className={row[5] > 0 ? "plus" : "minus"}>{money(row[5])}</strong>
                </div>
              ))}
            </div>
          </article>

          <article className="section-card">
            <h2>Debit & Credit Overview</h2>
            <div className="chart-heading">
              <p>$7,560 Debited & $5,420 Credited in this Week</p>
              <div>
                <span><i className="dot debit" /> Debit</span>
                <span><i className="dot credit" /> Credit</span>
              </div>
            </div>
            <div className="credit-chart">
              {["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"].map((day, index) => (
                <div key={day}>
                  <span className="debit-bar" style={{ height: [88, 62, 58, 142, 92, 145, 122][index] }} />
                  <span className="credit-bar" style={{ height: [155, 122, 82, 72, 143, 57, 145][index] }} />
                  <small>{day}</small>
                </div>
              ))}
            </div>
          </article>
        </div>

        <aside className="account-side">
          <article className="section-card">
            <div className="section-title">
              <h2>My Card</h2>
              <button className="link-btn" onClick={() => onNavigate("transactions")}>See All</button>
            </div>
            <BankCard variant="primary" holder="Eddy Cusuma" balance="$5,756" />
          </article>

          <article className="section-card">
            <h2>Invoices Sent</h2>
            <div className="invoice-list">
              <Invoice icon="fa-apple" tone="mint" title="Apple Store" time="5h ago" amount="$450" brand />
              <Invoice icon="fa-user" tone="yellow" title="Michael" time="2 days ago" amount="$160" />
              <Invoice icon="fa-playstation" tone="blue" title="Playstation" time="5 days ago" amount="$1085" brand />
              <Invoice icon="fa-user" tone="pink" title="William" time="10 days ago" amount="$90" />
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
}

function Stat({ icon, tone, label, value }) {
  return (
    <article className="stat-card">
      <span className={`circle ${tone}`}>
        <i className={`fa-solid ${icon}`} />
      </span>
      <p>
        {label}
        <strong>{value}</strong>
      </p>
    </article>
  );
}

function Invoice({ icon, tone, title, time, amount, brand }) {
  return (
    <div className="invoice-row">
      <span className={`circle ${tone}`}>
        <i className={`${brand ? "fa-brands" : "fa-regular"} ${icon}`} />
      </span>
      <p>
        <strong>{title}</strong>
        <small>{time}</small>
      </p>
      <b>{amount}</b>
    </div>
  );
}

function Settings({ onToast }) {
  const [tab, setTab] = useState("profile");

  return (
    <section className="page setting-page">
      <article className="settings-card">
        <div className="tabs settings-tabs">
          {[
            ["profile", "Edit Profile"],
            ["preferences", "Preferences"],
            ["security", "Security"],
          ].map(([id, label]) => (
            <button className={`tab ${tab === id ? "active" : ""}`} key={id} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>

        {tab === "profile" && <ProfileForm onToast={onToast} />}
        {tab === "preferences" && <PreferencesForm onToast={onToast} />}
        {tab === "security" && <SecurityForm onToast={onToast} />}
      </article>
    </section>
  );
}

function ProfileForm({ onToast }) {
  return (
    <form className="profile-form" onSubmit={(event) => saveForm(event, onToast)}>
      <div className="profile-photo">
        <img src="https://i.pravatar.cc/150?img=32" alt="Charlene Reed" />
        <button type="button"><i className="fa-solid fa-pen" /></button>
      </div>
      <div className="form-grid">
        <Field label="Your Name" value="Charlene Reed" />
        <Field label="User Name" value="Charlene Reed" />
        <Field label="Email" value="charlenereed@gmail.com" />
        <Field label="Password" value="123456789" type="password" />
        <Field label="Date of Birth" value="25 January 1990" />
        <Field label="Present Address" value="San Jose, California, USA" />
        <Field label="Permanent Address" value="San Jose, California, USA" />
        <Field label="City" value="San Jose" />
        <Field label="Postal Code" value="45962" />
        <Field label="Country" value="USA" />
        <button className="save-btn" type="submit">Save</button>
      </div>
    </form>
  );
}

function PreferencesForm({ onToast }) {
  return (
    <form className="settings-form" onSubmit={(event) => saveForm(event, onToast)}>
      <div className="form-grid two-col">
        <Field label="Currency" value="USD" />
        <Field label="Time Zone" value="(GMT-12:00) International Date Line West" />
      </div>
      <div className="switches">
        <h3>Notification</h3>
        <Switch checked label="I send or receive digital currency" />
        <Switch label="I receive merchant order" />
        <Switch checked label="There are recommendation for my account" />
      </div>
      <button className="save-btn" type="submit">Save</button>
    </form>
  );
}

function SecurityForm({ onToast }) {
  return (
    <form className="settings-form security-form" onSubmit={(event) => saveForm(event, onToast)}>
      <div className="switches">
        <h3>Two-factor Authentication</h3>
        <Switch checked label="Enable or disable two factor authentication" />
      </div>
      <div className="password-fields">
        <h3>Change Password</h3>
        <Field label="Current Password" value="123456789" type="password" />
        <Field label="New Password" value="123456789" type="password" />
      </div>
      <button className="save-btn" type="submit">Save</button>
    </form>
  );
}

function Field({ label, value, type = "text" }) {
  return (
    <label className="field">
      {label}
      <input type={type} defaultValue={value} />
    </label>
  );
}

function Switch({ label, checked = false }) {
  return (
    <label className="switch-row">
      <input type="checkbox" defaultChecked={checked} />
      <span />
      {label}
    </label>
  );
}

function saveForm(event, onToast) {
  event.preventDefault();
  onToast("Settings saved successfully.");
}

function EmptyPage({ item }) {
  return (
    <section className="page">
      <article className="empty-page">
        <span>
          <i className={`${item.regular ? "fa-regular" : "fa-solid"} ${item.icon}`} />
        </span>
        <h2>Halaman {item.label}</h2>
      </article>
    </section>
  );
}
