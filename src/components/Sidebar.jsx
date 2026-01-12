import { useState } from 'react'
import { FiHome, FiSearch, FiPlus, FiHeart } from 'react-icons/fi'
import { useLibrary } from '../state/LibraryContext.jsx'
import { useNavigate, useLocation } from 'react-router-dom'

const NavItem = ({ icon: Icon, label, onClick, active }) => {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 rounded-md hover:bg-spotify-hover cursor-pointer ${active ? 'bg-spotify-hover' : ''}`}
      onClick={onClick}
    >
      <Icon className="text-xl" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  )
}

export default function Sidebar() {
  const { library, createPlaylist } = useLibrary()
  const [creating, setCreating] = useState(false)
  const [name, setName] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const path = location.pathname

  return (
    <aside className="w-64 bg-spotify-panel h-full flex flex-col gap-4 p-3">
      <div className="space-y-2">
        <NavItem icon={FiHome} label="Home" onClick={() => navigate('/')} active={path === '/'} />
        <NavItem icon={FiSearch} label="Search" onClick={() => navigate('/search')} active={path.startsWith('/search')} />
        <div className="flex items-center justify-between px-4">
          <span className="text-sm font-medium">Your Library</span>
        </div>
      </div>
      <div className="space-y-2">
        <NavItem
          icon={FiPlus}
          label="Create Playlist"
          onClick={() => {
            setCreating(true)
          }}
        />
        <NavItem icon={FiHeart} label="Liked Songs" onClick={() => navigate('/playlist/likes')} active={path === '/playlist/likes'} />
      </div>
      <div className="mt-2 flex-1 overflow-y-auto">
        <div className="text-xs text-gray-400 px-4 mb-2">Playlists</div>
        <ul className="space-y-1">
          {library.playlists.map(item => (
            <li
              key={item.id}
              className="px-4 py-2 rounded-md hover:bg-spotify-hover cursor-pointer text-sm"
              onClick={() => navigate(`/playlist/${item.id}`)}
            >
              {item.name}
            </li>
          ))}
        </ul>
        {creating && (
          <div className="px-4 pt-2">
            <input
              className="w-full bg-black/40 rounded px-2 py-1 text-sm"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Playlist name"
              onKeyDown={e => {
                if (e.key === 'Enter' && name.trim()) {
                  const id = createPlaylist(name.trim())
                  setName('')
                  setCreating(false)
                  navigate(`/playlist/${id}`)
                }
                if (e.key === 'Escape') {
                  setCreating(false)
                  setName('')
                }
              }}
            />
          </div>
        )}
      </div>
    </aside>
  )
}
