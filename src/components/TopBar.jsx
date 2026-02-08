export default function TopBar() {
  return (
    <div className="sticky top-0 z-10 backdrop-blur-md bg-background-light/80 dark:bg-background-dark/80 px-8 py-6">
      <div className="max-w-6xl mx-auto flex items-center gap-6">
        <SearchBar />
        <UserActions />
      </div>
    </div>
  );
}

function SearchBar() {
  return (
    <div className="relative flex-1">
      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
        search
      </span>
      <input
        className="w-full rounded-xl pl-12 pr-16 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
        placeholder="Search snippets, algorithms, or tags..."
      />
      <kbd className="absolute right-4 top-1/2 -translate-y-1/2 text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
        ⌘ K
      </kbd>
    </div>
  );
}

function UserActions() {
  return (
    <div className="flex items-center gap-4">
      <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800">
        <span className="material-symbols-outlined">notifications</span>
      </button>
      <div className="h-10 w-10 rounded-full bg-slate-300 dark:bg-slate-700 border-2 border-primary" />
    </div>
  );
}
