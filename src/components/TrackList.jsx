import { FiHeart, FiPlay } from 'react-icons/fi'
import { usePlayer } from '../state/PlayerContext.jsx'
import { useLibrary } from '../state/LibraryContext.jsx'

export default function TrackList({ tracks }) {
  const { playTrack } = usePlayer()
  const { library, toggleLike } = useLibrary()
  const liked = id => library.likes.includes(id)

  return (
    <div className="divide-y divide-black/30">
      {tracks.map((t, i) => (
        <div key={t.id} className="grid grid-cols-12 items-center py-2 hover:bg-spotify-hover rounded px-2">
          <div className="col-span-1 text-xs text-gray-400">{i + 1}</div>
          <div className="col-span-6 flex items-center gap-3">
            <img src={t.cover} alt={t.title} className="w-10 h-10 rounded-md object-cover" />
            <div>
              <div className="text-sm font-medium">{t.title}</div>
              <div className="text-xs text-gray-400">{t.artist}</div>
            </div>
          </div>
          <div className="col-span-3 text-xs text-gray-400">{Math.floor((t.duration || 0) / 60)}:{String(Math.floor((t.duration || 0) % 60)).padStart(2, '0')}</div>
          <div className="col-span-2 flex items-center justify-end gap-3">
            <button className={`p-2 rounded-full ${liked(t.id) ? 'bg-spotify-green text-black' : 'bg-black/40 hover:bg-black/60'}`} onClick={() => toggleLike(t.id)}>
              <FiHeart />
            </button>
            <button className="p-2 rounded-full bg-black/40 hover:bg-black/60" onClick={() => playTrack(t, tracks)}>
              <FiPlay />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
