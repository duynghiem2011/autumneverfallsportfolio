/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'

import { IconArrowRight2 } from '@/assets/svg'

import videos from '../../data.json'

const defaultTheme = {
  bg: '#FCE7F3',
  text: '#500724',
  role: '#DB2777',
}

const Video = () => {
  const { id } = useParams()
  const video = useMemo(
    () => videos.find((item) => item.videoId === id),
    [id],
  )

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [id])

  const theme = (video as any)?.theme || defaultTheme

  useEffect(() => {
    if (theme?.bg) {
      const originalBg = document.body.style.backgroundColor
      const originalBgImg = document.body.style.backgroundImage
      document.body.style.backgroundColor = theme.bg
      document.body.style.backgroundImage = 'none'
      return () => {
        document.body.style.backgroundColor = originalBg
        document.body.style.backgroundImage = originalBgImg
      }
    }
  }, [theme?.bg])

  const roles = video?.description
    ? video.description
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
    : []

  return (
    <div className="w-full min-h-screen py-6 md:py-10 transition-colors duration-500">
      {/* Full-viewport background layer */}
      <div
        className="fixed inset-0 -z-10 transition-colors duration-500 ease-in-out pointer-events-none"
        style={{ backgroundColor: theme.bg }}
      />

      <div className="w-full md:max-w-[1100px] flex flex-col justify-start items-start mx-auto px-3 sm:px-6">
        <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 shadow-sm border hover:shadow-md hover:bg-white/95"
            style={{
              color: theme.text,
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              borderColor: 'rgba(255, 255, 255, 0.95)',
            }}
          >
            <IconArrowRight2 className="w-5 h-5 sm:w-6 sm:h-6 !rotate-90 transition-transform duration-300 group-hover:-translate-x-1" />
            <span className="font-semibold text-sm sm:text-base tracking-wide">
              Back to home
            </span>
          </Link>

          {(video as any)?.facebookUrl && (
            <a
              href={(video as any).facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 shadow-sm border hover:shadow-md hover:bg-white/95"
              style={{
                color: theme.text,
                backgroundColor: 'rgba(255, 255, 255, 0.75)',
                borderColor: 'rgba(255, 255, 255, 0.95)',
              }}
            >
              <span>Original Post ↗</span>
            </a>
          )}
        </div>

        {video?.type === 'video' || (video as any)?.src ? (
          <div className="w-full overflow-hidden rounded-2xl shadow-2xl bg-black aspect-video flex items-center justify-center">
            <video
              controls
              autoPlay
              playsInline
              poster={(video as any)?.thumb}
              className="w-full h-full max-h-[75vh] object-contain rounded-2xl"
              src={(video as any)?.src}
            />
          </div>
        ) : video?.type === 'facebook' ? (
          <div className="w-full overflow-hidden rounded-2xl shadow-2xl aspect-video bg-black">
            <iframe
              allowFullScreen
              className="w-full h-full rounded-2xl border-0"
              src={`https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Ffacebook%2Fvideos%2F${id}&show_text=false&appId`}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        ) : (
          <div className="w-full overflow-hidden rounded-2xl shadow-2xl aspect-video bg-black">
            <iframe
              allowFullScreen
              className="w-full h-full rounded-2xl border-0"
              src={`https://www.youtube.com/embed/${id}?autoplay=1`}
              title={video?.title || 'YouTube video player'}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          </div>
        )}

        <div className="mt-6 sm:mt-8 w-full">
          {/* Project Role Badges */}
          {roles.length > 0 && (
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
              {roles.map((role, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs sm:text-base md:text-lg font-bold tracking-wider uppercase shadow-md bg-white/95 backdrop-blur-md border transition-all"
                  style={{
                    color: theme.role,
                    borderColor: `${theme.role}35`,
                  }}
                >
                  <span
                    className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full mr-2 sm:mr-2.5 shrink-0"
                    style={{ backgroundColor: theme.role }}
                  />
                  {role}
                </div>
              ))}
            </div>
          )}

          {/* Project Title */}
          <h1
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-snug"
            style={{ color: theme.text }}
          >
            {video?.title}
          </h1>
        </div>
      </div>
    </div>
  )
}

export default Video
