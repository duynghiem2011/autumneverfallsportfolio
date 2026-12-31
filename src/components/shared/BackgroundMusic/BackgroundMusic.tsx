import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export const BackgroundMusic: React.FC = () => {
  const location = useLocation()
  const isLobby = location.pathname === '/'

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState<boolean>(true)
  const [isMuted, setIsMuted] = useState<boolean>(false)
  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('bg_music_volume')
      // Setting default volume to 50%
      return saved !== null ? parseInt(saved, 10) : 50
    } catch {
      return 50
    }
  })

  // Synchronize audio volume and muted state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
      audioRef.current.muted = isMuted
    }
  }, [volume, isMuted])

  // Route control: only play in lobby ('/'), immediately pause when entering video view
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (!isLobby) {
      audio.pause()
      return
    }

    // In lobby: play if isPlaying is true
    if (isPlaying) {
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay policy prevented immediate playback without user gesture
            setIsPlaying(false)
            const unlock = () => {
              if (location.pathname === '/') {
                audio
                  .play()
                  .then(() => setIsPlaying(true))
                  .catch(() => {})
              }
              window.removeEventListener('click', unlock)
              window.removeEventListener('touchstart', unlock)
              window.removeEventListener('keydown', unlock)
            }
            window.addEventListener('click', unlock, { once: true })
            window.addEventListener('touchstart', unlock, { once: true })
            window.addEventListener('keydown', unlock, { once: true })
          })
      }
    }
  }, [isLobby, location.pathname, isPlaying])

  // If not on lobby page, completely unmount controller and pause audio
  if (!isLobby) {
    return (
      <audio
        ref={audioRef}
        src="/audio/about_you.mp3"
        loop
        preload="auto"
      />
    )
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying && !isMuted) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setIsMuted(false)
        })
        .catch(() => {})
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      audio.muted = false
      setIsMuted(false)
      if (volume === 0) {
        setVolume(50)
        audio.volume = 0.5
      }
      if (!isPlaying) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      }
    } else {
      audio.muted = true
      setIsMuted(true)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10)
    setVolume(val)
    try {
      localStorage.setItem('bg_music_volume', val.toString())
    } catch {}

    const audio = audioRef.current
    if (audio) {
      audio.volume = val / 100
      if (val === 0) {
        audio.muted = true
        setIsMuted(true)
      } else {
        audio.muted = false
        setIsMuted(false)
        if (!isPlaying) {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {})
        }
      }
    }
  }

  return (
    <>
      {/* Native HTML5 Audio with The 1975 - About You */}
      <audio
        ref={audioRef}
        src="/audio/about_you.mp3"
        loop
        preload="auto"
      />

      {/* Fixed, compact audio controller - Only visible in lobby */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 select-none group">
        {/* Tooltip showing song title on hover */}
        <div className="absolute -top-9 right-0 px-3 py-1 rounded-lg bg-stone-900/95 backdrop-blur-md border border-white/20 text-white text-xs font-medium whitespace-nowrap shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center gap-1.5">
          <span className="text-[11px]">🎵</span>
          <span>The 1975 - About You</span>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/85 backdrop-blur-md border border-white/15 text-white shadow-xl">
          {/* Spinning Vinyl Record Thumbnail */}
          <div
            onClick={togglePlay}
            className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-neutral-900 via-stone-800 to-neutral-700 border border-white/20 flex items-center justify-center shrink-0 shadow-md cursor-pointer hover:border-amber-400 transition-colors"
            title={isPlaying && !isMuted ? 'Tạm dừng nhạc' : 'Phát nhạc: The 1975 - About You'}
          >
            {/* Spinning Groove */}
            <div
              className={`w-full h-full rounded-full border border-stone-600/60 flex items-center justify-center ${
                isPlaying && !isMuted ? 'animate-spin' : ''
              }`}
              style={{ animationDuration: '4s' }}
            >
              {/* Vinyl Center Hole */}
              <div className="w-3 h-3 rounded-full bg-amber-500 border border-amber-300 flex items-center justify-center shadow-inner">
                <div className="w-1 h-1 rounded-full bg-black" />
              </div>
            </div>
          </div>

          {/* Play/Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            className="w-6 h-6 rounded-full flex items-center justify-center text-white/90 hover:text-white transition-colors cursor-pointer"
            title={isPlaying && !isMuted ? 'Tạm dừng nhạc' : 'Phát nhạc'}
          >
            {isPlaying && !isMuted ? (
              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-3 h-3 fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Mute/Unmute Button */}
          <button
            type="button"
            onClick={toggleMute}
            className="w-6 h-6 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
            title={isMuted || volume === 0 ? 'Bật âm thanh' : 'Tắt tiếng (Mute)'}
          >
            {isMuted || volume === 0 ? (
              <svg className="w-3.5 h-3.5 fill-current text-rose-400" viewBox="0 0 24 24">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5 fill-current text-white/90" viewBox="0 0 24 24">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            )}
          </button>

          {/* Compact Volume Slider */}
          <div className="flex items-center gap-1.5">
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-14 sm:w-16 h-1 bg-white/20 rounded-full appearance-none cursor-pointer accent-white"
              title={`Âm lượng: ${isMuted ? 0 : volume}%`}
            />
            <span className="text-[10px] text-white/60 font-mono w-5 text-right">
              {isMuted ? 0 : volume}
            </span>
          </div>

          {/* Indicator Pulse Dot */}
          {isPlaying && !isMuted && (
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-0.5" />
          )}
        </div>
      </div>
    </>
  )
}

export default BackgroundMusic
