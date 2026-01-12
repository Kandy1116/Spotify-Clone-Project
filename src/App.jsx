import { useMemo } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import PlayerBar from './components/PlayerBar.jsx'
import { PlayerProvider } from './state/PlayerContext.jsx'
import { LibraryProvider } from './state/LibraryContext.jsx'
import PlaylistView from './pages/PlaylistView.jsx'
import SearchView from './pages/SearchView.jsx'
import { Routes, Route, useSearchParams, useNavigate } from 'react-router-dom'

export default function App() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const search = params.get('q') || ''
  const setSearch = v => {
    const p = new URLSearchParams(params)
    if (v) p.set('q', v)
    else p.delete('q')
    setParams(p, { replace: true })
    navigate('/search')
  }

  return (
    <LibraryProvider>
      <PlayerProvider>
        <div className="min-h-screen bg-spotify-bg">
          <div className="flex h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <Header onSearchChange={setSearch} />
              <main className="flex-1 overflow-y-auto p-6 pb-24">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/search" element={<SearchView query={search} />} />
                  <Route path="/playlist/:id" element={<PlaylistView />} />
                </Routes>
              </main>
              <PlayerBar />
            </div>
          </div>
        </div>
      </PlayerProvider>
    </LibraryProvider>
  )
}
