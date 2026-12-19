interface HeaderProps {
  query: string;
  onQueryChange: (value: string) => void;
}

export function Header({ query, onQueryChange }: HeaderProps) {
  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Frame home">
        <span className="brand-mark">F.</span>
        <span>FRAME</span>
      </a>
      <div className="search-wrap">
        <span aria-hidden="true">⌕</span>
        <input
          aria-label="Search photos"
          type="search"
          placeholder="Search photos, places, moods..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <kbd>/</kbd>
      </div>
      <div className="profile" aria-label="Your profile">T</div>
    </header>
  );
}