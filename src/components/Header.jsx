import { FiChevronLeft, FiChevronRight, FiBell } from 'react-icons/fi'

export default function Header({ onSearchChange }) {
  return (
    <header className="bg-spotify-panel/80 backdrop-blur flex items-center justify-between px-6 py-3">
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full bg-black/40 hover:bg-black/60">
          <FiChevronLeft />
        </button>
        <button className="p-2 rounded-full bg-black/40 hover:bg-black/60">
          <FiChevronRight />
        </button>
      </div>
      <div className="flex items-center gap-4">
        <input
          type="text"
          className="bg-black/40 hover:bg-black/60 px-3 py-2 rounded-md text-sm"
          placeholder="Search"
          onChange={e => onSearchChange(e.target.value)}
        />
        <button className="p-2 rounded-full bg-black/40 hover:bg-black/60">
          <FiBell />
        </button>
        <div className="flex items-center gap-2 bg-black/40 hover:bg-black/60 px-3 py-2 rounded-full cursor-pointer">
          <div className="w-6 h-6 rounded-full bg-spotify-green" />
          <span className="text-sm">User</span>
        </div>
      </div>
    </header>
  )
}
