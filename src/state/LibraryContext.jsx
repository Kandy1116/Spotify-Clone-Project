import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { tracks } from '../data/tracks'

const LibraryContext = createContext(null)

const LS_KEY = 'spotify_clone_library'

function loadState() {
  const raw = localStorage.getItem(LS_KEY)
  if (!raw) {
    return {
      playlists: [
        { id: 'p1', name: 'Daily Mix', trackIds: ['t1', 't2', 't3'] },
        { id: 'p2', name: 'Chill Vibes', trackIds: ['t4', 't5', 't6'] }
      ],
      likes: []
    }
  }
  try {
    return JSON.parse(raw)
  } catch {
    return { playlists: [], likes: [] }
  }
}

export function LibraryProvider({ children }) {
  const [library, setLibrary] = useState(loadState())

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(library))
  }, [library])

  const createPlaylist = name => {
    const id = `p${Date.now()}`
    setLibrary(s => ({ ...s, playlists: [...s.playlists, { id, name, trackIds: [] }] }))
    return id
  }

  const addToPlaylist = (playlistId, trackId) => {
    setLibrary(s => ({
      ...s,
      playlists: s.playlists.map(p => (p.id === playlistId ? { ...p, trackIds: [...p.trackIds, trackId] } : p))
    }))
  }

  const removeFromPlaylist = (playlistId, trackId) => {
    setLibrary(s => ({
      ...s,
      playlists: s.playlists.map(p =>
        p.id === playlistId ? { ...p, trackIds: p.trackIds.filter(id => id !== trackId) } : p
      )
    }))
  }

  const toggleLike = trackId => {
    setLibrary(s => {
      const liked = s.likes.includes(trackId)
      return { ...s, likes: liked ? s.likes.filter(id => id !== trackId) : [...s.likes, trackId] }
    })
  }

  const getTrack = id => tracks.find(t => t.id === id)
  const getTracks = ids => ids.map(getTrack).filter(Boolean)

  const value = useMemo(
    () => ({
      library,
      setLibrary,
      createPlaylist,
      addToPlaylist,
      removeFromPlaylist,
      toggleLike,
      getTrack,
      getTracks,
      tracks
    }),
    [library]
  )

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>
}

export function useLibrary() {
  return useContext(LibraryContext)
}
