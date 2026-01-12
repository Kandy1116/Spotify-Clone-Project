import { useLibrary } from '../state/LibraryContext.jsx'
import TrackList from '../components/TrackList.jsx'

export default function SearchView({ query }) {
  const { tracks } = useLibrary()
  const q = (query || '').toLowerCase()
  const results = tracks.filter(
    t => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q)
  )
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Search</h1>
      <TrackList tracks={results} />
    </div>
  )
}
