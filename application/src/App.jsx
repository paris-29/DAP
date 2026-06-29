import { useMemo, useState } from "react";
import {
  challenges,
  friends,
  quickActions,
  splitMembers,
  student,
  transactions,
  vaults,
} from "./data.js";
import { Icon } from "./icons.jsx";

const currency = new Intl.NumberFormat("en-IN");

function money(value) {
  return `Rs ${currency.format(Math.abs(value))}`;
}

function progress(saved, target) {
  return Math.round((saved / target) * 100);
}

function TopBar() {
  return (
    <header className="top-bar">
      <div className="profile-lockup">
        <div className="avatar">
          <img src="/assets/adam-no-bg.png" alt="" />
        </div>
        <div>
          <p className="eyebrow">Today</p>
          <h1>Hey {student.name}</h1>
        </div>
      </div>
      <button className="icon-button has-alert" aria-label="Notifications">
        <Icon name="bell" />
      </button>
    </header>
  );
}

function BalanceHero() {
  return (
    <section className="balance-hero" aria-label="Balance overview">
      <p className="eyebrow">Total Balance</p>
      <strong>{money(student.balance)}</strong>
      <div className="balance-strip">
        <span>Available <b>{money(student.available)}</b></span>
        <span className="dot" />
        <span>Locked <b>{money(student.locked)}</b></span>
      </div>
    </section>
  );
}

function GoalCard() {
  const mainVault = vaults[0];
  const pct = progress(mainVault.saved, mainVault.target);

  return (
    <section className="glass-card goal-card">
      <div className="card-heading">
        <div>
          <h2>{mainVault.name}</h2>
          <p><Icon name="lock" size={15} /> {mainVault.status}</p>
        </div>
        <div className="round-icon">
          <Icon name={mainVault.icon} />
        </div>
      </div>
      <div className="goal-grid">
        <div className="progress-ring" style={{ "--value": `${pct}%` }}>
          <span>{pct}%</span>
        </div>
        <div>
          <span className="muted">Current</span>
          <strong>{money(mainVault.saved)}</strong>
        </div>
        <div>
          <span className="muted">Target</span>
          <strong className="target">{money(mainVault.target)}</strong>
        </div>
      </div>
    </section>
  );
}

function QuickActions({ onSelect }) {
  return (
    <section className="quick-actions" aria-label="Quick actions">
      {quickActions.map((action) => (
        <button
          className={action.featured ? "quick-action featured" : "quick-action"}
          key={action.id}
          onClick={() => onSelect(action.id)}
        >
          <span><Icon name={action.icon} /></span>
          <b>{action.label}</b>
        </button>
      ))}
    </section>
  );
}

function ChallengeBanner({ onOpen }) {
  return (
    <button className="challenge-banner" onClick={onOpen}>
      <span className="badge-icon"><Icon name="trophy" /></span>
      <b>Complete 1 challenge to unlock a <em>2% boost</em></b>
      <Icon name="arrow" />
    </button>
  );
}

function Transactions() {
  return (
    <section className="section-stack">
      <div className="section-title">
        <h2>Recent</h2>
        <button>See All</button>
      </div>
      <div className="transaction-list">
        {transactions.map((item) => (
          <article className="transaction" key={item.id}>
            <span className={item.amount > 0 ? "tx-icon positive" : "tx-icon"}>
              <Icon name={item.amount > 0 ? "arrow" : "piggy"} />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.meta}</p>
            </div>
            <strong className={item.amount > 0 ? "positive" : ""}>
              {item.amount > 0 ? "+" : "-"}{money(item.amount)}
            </strong>
          </article>
        ))}
      </div>
    </section>
  );
}

function VaultsScreen() {
  return (
    <main className="screen-content">
      <div className="page-title-row">
        <h2>Vaults</h2>
        <button className="primary-pill"><Icon name="plus" /> Create</button>
      </div>
      <section className="stats-strip">
        <div><span>Active</span><b>3</b></div>
        <div><span>Locked</span><b>{money(student.locked)}</b></div>
        <div><span>Streak</span><b>{student.streak}</b></div>
        <img src="/assets/coin.png" alt="" />
      </section>
      <div className="vault-list">
        {vaults.map((vault) => {
          const pct = progress(vault.saved, vault.target);
          return (
            <article className={`vault-card ${vault.accent}`} key={vault.id}>
              <div className="round-icon"><Icon name={vault.icon} /></div>
              <div className="vault-copy">
                <h3>{vault.name}</h3>
                <p>{vault.status}</p>
                <strong>{money(vault.saved)} / {currency.format(vault.target)}</strong>
                <span className="meter"><i style={{ width: `${pct}%` }} /></span>
              </div>
              <span className="vault-badge">{vault.badge}</span>
            </article>
          );
        })}
      </div>
    </main>
  );
}

function PayScreen() {
  return (
    <main className="screen-content pay-screen">
      <div className="page-title-row compact">
        <div>
          <h2>Pay & Split</h2>
          <p>Move money at the speed of light.</p>
        </div>
      </div>
      <section className="pay-mode-grid">
        <button><Icon name="send" /><b>Send</b></button>
        <button><Icon name="split" /><b>Split</b></button>
      </section>
      <div className="section-title">
        <h2>Quick Send</h2>
        <button><Icon name="search" size={17} /> Search</button>
      </div>
      <section className="friend-row">
        {friends.map((friend) => (
          <button className="friend" key={friend.id}>
            <span>{friend.initials}</span>
            <b>{friend.name}</b>
          </button>
        ))}
      </section>
      <section className="glass-card split-card">
        <div className="split-head">
          <div>
            <h3>After-school snacks</h3>
            <p>Yesterday - Paid by You</p>
          </div>
          <div>
            <span>Total</span>
            <strong>{money(420)}</strong>
          </div>
        </div>
        <div className="split-members">
          {splitMembers.map((member) => (
            <div key={member.name}>
              <span>{member.name}</span>
              <b>{money(member.amount)}</b>
            </div>
          ))}
        </div>
        <button className="primary-wide"><Icon name="reminder" /> Remind Friends</button>
      </section>
    </main>
  );
}

function ChallengeScreen() {
  return (
    <main className="screen-content">
      <div className="page-title-row compact">
        <div>
          <h2>Challenges</h2>
          <p>Small streaks that boost bigger goals.</p>
        </div>
      </div>
      <div className="challenge-list">
        {challenges.map((challenge) => (
          <article className="glass-card challenge-card" key={challenge.title}>
            <div>
              <span className="badge-icon"><Icon name="trophy" /></span>
              <div>
                <h3>{challenge.title}</h3>
                <p>{challenge.reward}</p>
              </div>
            </div>
            <span className="meter"><i style={{ width: `${challenge.progress}%` }} /></span>
          </article>
        ))}
      </div>
    </main>
  );
}

function ProfileScreen() {
  return (
    <main className="screen-content">
      <section className="profile-card glass-card">
        <img src="/assets/adam-no-bg.png" alt="" />
        <div>
          <p className="eyebrow">Student Account</p>
          <h2>{student.name} Sharma</h2>
          <span><Icon name="shield" size={16} /> Parent linked</span>
        </div>
      </section>
      <section className="parent-panel">
        <div>
          <span>Trust Score</span>
          <strong>{student.trustScore}</strong>
        </div>
        <div>
          <span>Allowance</span>
          <strong>{money(student.allowance)}</strong>
        </div>
      </section>
      <button className="primary-wide">Request top-up</button>
    </main>
  );
}

function HomeScreen({ onSelect }) {
  return (
    <main className="screen-content">
      <BalanceHero />
      <GoalCard />
      <QuickActions onSelect={onSelect} />
      <ChallengeBanner onOpen={() => onSelect("challenges")} />
      <Transactions />
    </main>
  );
}

function BottomNav({ active, onSelect }) {
  const tabs = [
    ["home", "Home", "home"],
    ["vaults", "Vaults", "wallet"],
    ["pay", "Pay", "pay"],
    ["challenges", "Challenges", "trophy"],
    ["profile", "Profile", "user"],
  ];

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {tabs.map(([id, label, icon]) => (
        <button
          className={active === id ? "active" : ""}
          key={id}
          onClick={() => onSelect(id)}
        >
          <Icon name={icon} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function AppShell({ activeTab, setActiveTab }) {
  const screen = useMemo(() => {
    if (activeTab === "vaults") return <VaultsScreen />;
    if (activeTab === "pay") return <PayScreen />;
    if (activeTab === "challenges") return <ChallengeScreen />;
    if (activeTab === "profile") return <ProfileScreen />;
    return <HomeScreen onSelect={setActiveTab} />;
  }, [activeTab]);

  return (
    <section className="phone-shell" aria-label="DAP application preview">
      <TopBar />
      {screen}
      <BottomNav active={activeTab} onSelect={setActiveTab} />
    </section>
  );
}

function DesktopContext({ activeTab, setActiveTab }) {
  return (
    <aside className="desktop-context">
      <div className="brand-panel">
        <img src="/assets/dap-lockup-white.png" alt="DAP" />
        <p>Teen-first money habits with vaults, splits, challenges, and parent visibility.</p>
      </div>
      <div className="coach-panel">
        <img src="/assets/Dap-hollow.png" alt="" />
        <div>
          <p className="eyebrow">Next Best Action</p>
          <h2>Add Rs 50 to New Phone</h2>
          <span>Stays on track for 12 Aug unlock.</span>
        </div>
        <button onClick={() => setActiveTab("vaults")}>Open Vaults</button>
      </div>
      <div className="desktop-tabs">
        {["home", "vaults", "pay", "challenges", "profile"].map((tab) => (
          <button
            className={activeTab === tab ? "active" : ""}
            key={tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </aside>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="app-canvas">
      <DesktopContext activeTab={activeTab} setActiveTab={setActiveTab} />
      <AppShell activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
