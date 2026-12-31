import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CSSTransition } from 'react-transition-group'

import Lanyard from '@/components/shared/Lanyard'
import SparkleBackground from '@/components/shared/SparkleBackground'
import { cn } from '@/utils'

import videos from '../../data.json'

const TABS = [{ id: 'all', label: 'Film & TVC Production' }] as const

type TabType = (typeof TABS)[number]['id']

const Home = () => {
  const videoRef = useRef<HTMLDivElement | null>(null)
  const hideSocialsTimer = useRef<number | null>(null)
  const [show, setShow] = useState(false)
  const [activeTab, setActiveTab] = useState<TabType>('all')
  const [showSocials, setShowSocials] = useState<boolean>(false)

  const openSocials = () => {
    if (hideSocialsTimer.current) {
      window.clearTimeout(hideSocialsTimer.current)
      hideSocialsTimer.current = null
    }
    setShowSocials(true)
  }

  const scheduleHideSocials = () => {
    if (hideSocialsTimer.current) {
      window.clearTimeout(hideSocialsTimer.current)
    }
    hideSocialsTimer.current = window.setTimeout(() => {
      setShowSocials(false)
      hideSocialsTimer.current = null
    }, 350)
  }

  useEffect(() => {
    return () => {
      if (hideSocialsTimer.current) {
        window.clearTimeout(hideSocialsTimer.current)
      }
    }
  }, [])

  useEffect(() => {
    const targetEl = document.getElementById('targetShow')

    if (targetEl) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (show) return
          setShow(entry.isIntersecting)
        },
        { threshold: 0.01, rootMargin: '180px 0px' },
      )

      observer.observe(targetEl)

      return () => observer.disconnect()
    }
  }, [show])

  const filteredVideos = useMemo(() => {
    return videos
  }, [])

  return (
    <>
      <SparkleBackground />
      <div className="relative z-10">
        <div className="w-full">
          <div className="relative min-h-[100svh] flex items-center justify-center w-full">
            {/* 3D Lanyard layer */}
            <div className="absolute z-[9999] inset-0 w-full pointer-events-none">
              <div className="w-full h-full pointer-events-auto">
                <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
              </div>
            </div>

            {/* Hero Artistic Typography & Social Links */}
            <div
              className="relative z-[10000] flex flex-col items-center justify-center group cursor-pointer px-4 translate-y-16 sm:translate-y-24 max-w-full"
              onMouseEnter={openSocials}
              onMouseLeave={scheduleHideSocials}
              onClick={() => {
                if (showSocials) {
                  setShowSocials(false)
                } else {
                  openSocials()
                }
              }}
            >
              <h1
                className="portfolio-art-title select-none transition-transform duration-500 group-hover:scale-[1.02] text-center"
                style={{
                  fontSize: 'clamp(4.4rem, 15.5vw, 13.5rem)',
                }}
              >
                Portfolio
              </h1>

              <p className="portfolio-art-subtitle text-xs sm:text-base md:text-lg mt-6 sm:mt-10 select-none opacity-85 text-center leading-relaxed">
                Võ Mai Thảo Nguyên{' '}
                <span className="inline-block mx-0.5">✦</span> Film &amp; TVC
                Production
              </p>

              {/* Continuous hover bridge + Social Media Links Floating Bar (always visible on mobile, hover-revealed on desktop) */}
              <div
                className={cn(
                  'mt-5 sm:mt-0 sm:absolute sm:top-full sm:left-1/2 sm:-translate-x-1/2 sm:pt-5 z-[10002] transition-all duration-300 ease-out select-none',
                  showSocials
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-100 translate-y-0 pointer-events-auto sm:opacity-0 sm:translate-y-2 sm:pointer-events-none',
                )}
                onMouseEnter={openSocials}
                onMouseLeave={scheduleHideSocials}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center gap-2.5 sm:gap-4 py-1.5 sm:py-2 px-3.5 sm:px-5 rounded-full bg-[#2d1b24]/90 backdrop-blur-xl border border-white/25 shadow-2xl whitespace-nowrap">
                  {/* Facebook Link */}
                  <a
                    href="https://www.facebook.com/vomaithaonguyen"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/fb flex items-center gap-2 px-2 sm:px-2.5 py-1.5 rounded-full hover:bg-white/10 transition-colors"
                    title="Facebook: Võ Mai Thảo Nguyên"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md group-hover/fb:scale-110 transition-transform">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-white/90 group-hover/fb:text-white">
                      Facebook
                    </span>
                  </a>

                  <span className="w-px h-5 bg-white/20" />

                  {/* Instagram Link */}
                  <a
                    href="https://www.instagram.com/autumneverfalls/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/insta flex items-center gap-2 px-2 sm:px-2.5 py-1.5 rounded-full hover:bg-white/10 transition-colors"
                    title="Instagram: @autumneverfalls"
                  >
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center shadow-md group-hover/insta:scale-110 transition-transform">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-white/90 group-hover/insta:text-white">
                      Instagram
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle scroll hint on mobile */}
            <div className="sm:hidden absolute bottom-5 left-1/2 -translate-x-1/2 z-[10000] pointer-events-none flex flex-col items-center gap-1 opacity-55">
              <span
                className="text-[11px] tracking-[0.2em] uppercase text-[#6b3c52]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Scroll
              </span>
              <span className="text-xs text-[#6b3c52] animate-bounce">↓</span>
            </div>
          </div>

          <div id="targetShow" className="h-2" />
          <CSSTransition
            mountOnEnter
            unmountOnExit
            nodeRef={videoRef}
            timeout={2000}
            in={show}
            classNames="fade"
          >
            <div ref={videoRef} className="w-full px-2 sm:px-3 pb-12 pt-4">
              <div className="mb-5 sm:mb-6 flex flex-wrap items-center gap-5 sm:gap-8 select-none">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'text-2xl sm:text-3xl font-semibold transition-all duration-200 cursor-pointer relative pb-1.5',
                      activeTab === tab.id
                        ? 'text-[#2d1b24]'
                        : 'text-[#6b3c52]/55 hover:text-[#2d1b24]/85',
                    )}
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                    }}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#2d1b24] rounded-full transition-all duration-300" />
                    )}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-4 pb-6">
                {filteredVideos.map((item) => (
                  <Card key={item.videoId} item={item} />
                ))}
              </div>
            </div>
          </CSSTransition>
        </div>
      </div>
    </>
  )
}

export default Home

const Card = ({ item }: { item: any }) => {
  const defaultSrc =
    item?.thumb ||
    (item?.type === 'facebook'
      ? ''
      : `https://img.youtube.com/vi/${item?.videoId}/maxresdefault.jpg`)
  const [imgSrc, setImgSrc] = useState(defaultSrc)

  const roleBadge =
    item?.category === 'producer_ep' ? 'Producer & EP' : 'PA'

  return (
    <Link
      key={item?.videoId}
      to={`/video/${item?.videoId}`}
      className="relative w-full h-full aspect-video overflow-hidden rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 ease-out will-change-transform bg-black/40 group"
    >
      {item?.gif ? (
        item.gif.endsWith('.mp4') || item.gif.endsWith('.webm') ? (
          <video
            src={item.gif}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full rounded-xl object-cover"
          />
        ) : (
          <img
            src={item.gif}
            alt={item?.title}
            className="w-full h-full rounded-xl object-cover"
          />
        )
      ) : (
        <img
          src={imgSrc}
          alt={item?.title}
          className="w-full h-full rounded-xl object-cover"
          onLoad={(e) => {
            if (
              item?.type !== 'facebook' &&
              imgSrc.includes('maxresdefault') &&
              e.currentTarget.naturalWidth === 120
            ) {
              setImgSrc(
                `https://img.youtube.com/vi/${item?.videoId}/hqdefault.jpg`,
              )
            }
          }}
          onError={() => {
            if (item?.type !== 'facebook' && imgSrc.includes('maxresdefault')) {
              setImgSrc(
                `https://img.youtube.com/vi/${item?.videoId}/hqdefault.jpg`,
              )
            }
          }}
        />
      )}

      {/* Clean caption overlay: subtly visible on mobile touch screens, hover-revealed on desktop */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-250 flex flex-col justify-end p-3 sm:p-3.5 pointer-events-none">
        <span className="inline-block w-fit mb-1 px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-white/90 text-[#2d1b24]">
          {roleBadge}
        </span>
        <p className="text-white text-xs sm:text-sm font-medium line-clamp-2 leading-snug">
          {item?.title}
        </p>
      </div>
    </Link>
  )
}
