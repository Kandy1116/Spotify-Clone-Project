import { useLibrary } from '../state/LibraryContext.jsx'
import { tracks } from '../data/tracks.js'
import TrackList from '../components/TrackList.jsx'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const { library } = useLibrary()
  const navigate = useNavigate()
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Good evening</h1>
      <section>
        <h2 className="text-xl font-semibold mb-3">Made for you</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {library.playlists.map(item => (
            <div
              key={item.id}
              className="bg-spotify-panel rounded-md p-3 hover:bg-spotify-hover cursor-pointer transition"
              onClick={() => navigate(`/playlist/${item.id}`)}
            >
              <img src={`https://picsum.photos/seed/${item.id}/200`} alt={item.name} className="w-full h-36 object-cover rounded-md mb-3" />
              <div className="text-sm font-medium">{item.name}</div>
              <div className="text-xs text-gray-400">Playlist</div>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-3">Popular</h2>
        <TrackList tracks={tracks} />
      </section>
    </div>
  )
}
