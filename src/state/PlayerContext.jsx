import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [current, setCurrent] = useState(null)
  const [queue, setQueue] = useState([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [repeat, setRepeat] = useState(false)
  const [shuffle, setShuffle] = useState(false)

  if (!audioRef.current) {
    audioRef.current = new Audio()
    audioRef.current.preload = 'auto'
    audioRef.current.volume = volume
  }

  useEffect(() => {
    const audio = audioRef.current
    const onTime = () => setPosition(audio.currentTime)
    const onDur = () => setDuration(audio.duration || 0)
    const onEnd = () => {
      if (repeat && current) {
        audio.currentTime = 0
        audio.play()
        return
      }
      next()
    }
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('durationchange', onDur)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('durationchange', onDur)
      audio.removeEventListener('ended', onEnd)
    }
  }, [repeat, current])

  useEffect(() => {
    audioRef.current.volume = volume
  }, [volume])

  const playTrack = (track, list = []) => {
    setCurrent(track)
    setQueue(list)
    audioRef.current.src = track.audioUrl
    audioRef.current.play()
    setIsPlaying(true)
  }

  const togglePlay = () => {
    if (!current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const seek = s => {
    audioRef.current.currentTime = s
    setPosition(s)
  }

  const next = () => {
    if (queue.length === 0) {
      setIsPlaying(false)
      return
    }
    const idx = queue.findIndex(t => t.id === current?.id)
    let nextIndex = idx + 1
    if (shuffle) {
      nextIndex = Math.floor(Math.random() * queue.length)
    }
    if (nextIndex >= queue.length) {
      setIsPlaying(false)
      return
    }
    const n = queue[nextIndex]
    playTrack(n, queue)
  }

  const prev = () => {
    if (queue.length === 0) return
    const idx = queue.findIndex(t => t.id === current?.id)
    const prevIndex = Math.max(0, idx - 1)
    const p = queue[prevIndex]
    playTrack(p, queue)
  }

  const value = useMemo(
    () => ({
      current,
      queue,
      isPlaying,
      volume,
      position,
      duration,
      repeat,
      shuffle,
      setShuffle,
      setRepeat,
      setVolume,
      playTrack,
      togglePlay,
      seek,
      next,
      prev
    }),
    [current, queue, isPlaying, volume, position, duration, repeat, shuffle]
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer() {
  return useContext(PlayerContext)
}
