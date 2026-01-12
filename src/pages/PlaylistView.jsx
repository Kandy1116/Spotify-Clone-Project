import { useLibrary } from '../state/LibraryContext.jsx'
import TrackList from '../components/TrackList.jsx'
import { useParams } from 'react-router-dom'

export default function PlaylistView() {
  const { library, getTracks } = useLibrary()
  const { id: playlistId } = useParams()
  if (!playlistId) return null
  if (playlistId === 'likes') {
    const likedTracks = getTracks(library.likes)
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-40 h-40 bg-spotify-panel rounded-md overflow-hidden">
            <img src={`https://picsum.photos/seed/liked/300`} alt="Liked Songs" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="text-xs uppercase text-gray-400">Playlist</div>
            <h1 className="text-3xl font-bold">Liked Songs</h1>
          </div>
        </div>
        <TrackList tracks={likedTracks} />
      </div>
    )
  }
  const playlist = library.playlists.find(p => p.id === playlistId)
  if (!playlist) return null
  const items = getTracks(playlist.trackIds)
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-40 h-40 bg-spotify-panel rounded-md overflow-hidden">
          <img src={`https://picsum.photos/seed/${playlist.id}/300`} alt={playlist.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="text-xs uppercase text-gray-400">Playlist</div>
          <h1 className="text-3xl font-bold">{playlist.name}</h1>
        </div>
      </div>
      <TrackList tracks={items} />
    </div>
  )
}
