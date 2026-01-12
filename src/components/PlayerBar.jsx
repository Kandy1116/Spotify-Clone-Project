import { FiPlay, FiPause, FiSkipBack, FiSkipForward, FiRepeat, FiShuffle, FiVolume2 } from 'react-icons/fi'
import { usePlayer } from '../state/PlayerContext.jsx'

export default function PlayerBar() {
  const { current, isPlaying, position, duration, volume, setVolume, togglePlay, next, prev, seek, shuffle, repeat, setShuffle, setRepeat } =
    usePlayer()

  const fmt = s => {
    if (!s || Number.isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const r = Math.floor(s % 60)
    return `${m}:${r.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed bottom-0 left-64 right-0 bg-spotify-panel border-t border-black/40 h-20 flex items-center px-4 gap-6">
      <div className="flex items-center gap-3 w-72">
        <div className="w-14 h-14 bg-black/40 rounded-md overflow-hidden">
          {current && <img src={current.cover} alt={current.title} className="w-full h-full object-cover" />}
        </div>
        <div className="flex flex-col">
          <div className="text-sm font-medium">{current ? current.title : 'Not playing'}</div>
          <div className="text-xs text-gray-400">{current ? current.artist : ''}</div>
        </div>
      </div>
      <div className="flex flex-col items-center flex-1">
        <div className="flex items-center gap-4 mb-2">
          <button className={`p-2 rounded-full ${shuffle ? 'bg-spotify-green text-black' : 'bg-black/40 hover:bg-black/60'}`} onClick={() => setShuffle(!shuffle)}>
            <FiShuffle />
          </button>
          <button className="p-2 rounded-full bg-black/40 hover:bg-black/60" onClick={prev}>
            <FiSkipBack />
          </button>
          <button className="p-3 rounded-full bg-white text-black hover:bg-gray-200" onClick={togglePlay}>
            {isPlaying ? <FiPause /> : <FiPlay />}
          </button>
          <button className="p-2 rounded-full bg-black/40 hover:bg-black/60" onClick={next}>
            <FiSkipForward />
          </button>
          <button className={`p-2 rounded-full ${repeat ? 'bg-spotify-green text-black' : 'bg-black/40 hover:bg-black/60'}`} onClick={() => setRepeat(!repeat)}>
            <FiRepeat />
          </button>
        </div>
        <div className="flex items-center gap-3 w-full max-w-xl">
          <span className="text-xs text-gray-400">{fmt(position)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="1"
            value={position || 0}
            onChange={e => seek(Number(e.target.value))}
            className="w-full"
          />
          <span className="text-xs text-gray-400">{fmt(duration)}</span>
        </div>
      </div>
      <div className="flex items-center gap-3 w-56 justify-end">
        <FiVolume2 />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={e => setVolume(Number(e.target.value))}
          className="w-32"
        />
      </div>
    </div>
  )
}
