import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark flex flex-col h-full overflow-y-auto">
      <SidebarHeader />
      <SidebarNav />
      <NewTemplateButton />
    </aside>
  );
}

/* ================= HEADER ================= */

function SidebarHeader() {
  return (
    <div className="p-6 flex items-center gap-3">
      <div className="size-8 bg-primary rounded flex items-center justify-center text-white">
        <span className="material-symbols-outlined">terminal</span>
      </div>
      <h1 className="text-xl font-bold tracking-tight">DSA Lib</h1>
    </div>
  );
}

/* ================= NAV ================= */

function SidebarNav() {
  return (
    <nav className="flex-1 px-4 space-y-1">

      <SectionLabel text="Navigation" />

      <NavItem to="/" exact icon="dashboard" label="Dashboard" />
      <NavItem to="/practice" icon="psychology" label="Practice Mode" />
      <NavItem to="/recent" icon="history" label="Recent Activity" />
      <NavItem to="/starred" icon="star" label="Starred" />

      <div className="pt-6">
        <SectionLabel text="Categories" />

        <NavItem to="/category/math" icon="functions" label="Math & NT" />
        <NavItem to="/category/graphs" icon="account_tree" label="Graphs & Trees" />
        <NavItem to="/category/ds" icon="data_array" label="Data Structures" />
        <NavItem to="/category/strings" icon="format_quote" label="Strings" />
        <NavItem to="/category/geometry" icon="polyline" label="Geometry" />
        <NavItem to="/category/flow" icon="water_drop" label="Flow & Matching" />
      </div>
    </nav>
  );
}

/* ================= REUSABLE ================= */

function SectionLabel({ text }) {
  return (
    <p className="pb-2 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
      {text}
    </p>
  );
}

function NavItem({ to, icon, label, exact }) {
  return (
    <NavLink
      to={to}
      exact={exact}
      activeClassName="bg-primary/10 text-primary font-medium"
      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
    >
      <span className="material-symbols-outlined text-xl">
        {icon}
      </span>
      {label}
    </NavLink>
  );
}

/* ================= FOOTER ================= */

function NewTemplateButton() {
  return (
    <div className="p-4 mt-auto">
      <button className="w-full flex items-center justify-center gap-2 bg-primary py-2.5 px-4 text-white rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:brightness-110 transition-all">
        <span className="material-symbols-outlined text-lg">add</span>
        New Template
      </button>
    </div>
  );
}
