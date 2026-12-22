import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

export default function Hero() {
  const [showCredit, setShowCredit] = useState(false)
  const [previewHeight, setPreviewHeight] = useState(460)

  useEffect(() => {
    const update = () => setPreviewHeight(window.innerWidth < 640 ? 300 : 460)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return (
    <>
    <section className="relative overflow-hidden bg-cream text-dark">
      <img
        src="/leaf.png"
        alt=""
        aria-hidden="true"
        className="absolute top-[-200px] left-[-100px] z-0 w-105 -scale-x-100 rotate-80 pointer-events-none opacity-85 animate-[leaf-slide-left_1.2s_ease_0.3s_both] max-sm:top-[-110px] max-sm:left-[-65px] max-sm:w-60"
      />
      <img
        src="/leaf.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[-60px] bottom-[-200px] z-0 w-105 opacity-85 animate-[leaf-slide-right_1.2s_ease_0.3s_both] max-sm:right-[-32px] max-sm:bottom-[-110px] max-sm:w-60"
      />
      <div className="relative z-1 flex flex-col items-center justify-center px-12 pt-20 pb-12 text-center max-md:px-6 max-md:pt-14 max-md:pb-10">
        <h1 className="mb-6 animate-[hero-fade-up_0.8s_ease_forwards] font-serif text-[clamp(48px,6.5vw,90px)] leading-none font-normal tracking-[-0.01em] text-dark uppercase opacity-0 delay-100">
          Isabelle<br />Usuquen
        </h1>

        <div className="mb-5 flex w-65 animate-[hero-fade-up_0.8s_ease_forwards] items-center gap-2.5 opacity-0 delay-[550ms]">
          <span className="block h-px flex-1 bg-terra" />
          <svg className="shrink-0" viewBox="0 0 16 16" width="14" height="14" fill="none">
            <path d="M8 0 L16 8 L8 16 L0 8 Z" fill="var(--color-terra)" />
          </svg>
          <span className="block h-px flex-1 bg-terra" />
        </div>

        <p className="animate-[hero-fade-up_0.8s_ease_forwards] text-[0.85rem] tracking-[0.18em] text-dark uppercase opacity-0 delay-[550ms]">
          Actor &nbsp;|&nbsp; Singer &nbsp;|&nbsp; Dancer
        </p>
      </div>

      <div className="relative z-1 flex animate-[hero-fade-up_0.8s_ease_forwards] justify-center px-4 opacity-0 delay-1000 max-md:px-3 max-sm:px-2">
        <button type="button" onClick={() => setShowCredit(true)} className="block w-1/3 cursor-pointer border-none bg-none p-0 max-sm:w-1/2">
          <img src="/IMG_6221.PNG" alt="Isabelle Usuquen" className="block aspect-[2.5/4] w-full rounded-sm object-cover object-top" />
        </button>
      </div>

      {showCredit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/50 px-6 animate-[lightbox-fade_0.2s_ease_forwards]"
          onClick={() => setShowCredit(false)}
        >
          <div
            className="relative flex flex-col items-center gap-4 border-2 border-terra bg-cream px-12 py-8 text-center shadow-lg max-sm:px-8 max-sm:py-6"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowCredit(false)}
              aria-label="Close"
              className="absolute top-2 right-3 cursor-pointer border-none bg-none text-2xl leading-none text-terra transition-opacity duration-150 hover:opacity-70"
            >
              &times;
            </button>
            <p className="font-serif text-[clamp(18px,2.5vw,26px)] tracking-[0.06em] text-dark uppercase">
              Photo by Robert Quiles
            </p>
          </div>
        </div>
      )}

      <div className="relative z-1 flex animate-[hero-fade-up_0.8s_ease_forwards] flex-col items-center gap-5 px-12 pt-7 pb-22 opacity-0 delay-1000 max-md:px-8 max-md:pt-6 max-md:pb-14 max-sm:px-5 max-sm:pt-5 max-sm:pb-12">
        <span className="block h-px w-4/5 max-w-125 bg-rose" />

        <Link
          to="/about"
          className="inline-block border border-terra px-16 py-5 font-serif text-[clamp(22px,3vw,34px)] tracking-[0.06em] text-dark uppercase transition-colors duration-200 hover:bg-terra hover:text-cream"
        >
          About Me
        </Link>

        <div className="flex w-full max-w-250 flex-wrap items-start justify-center gap-10 py-4 max-sm:gap-8">
          <div className="flex flex-col items-center gap-3">
            <h3 className="font-serif text-[clamp(16px,2vw,22px)] tracking-[0.06em] text-terra uppercase">Resume</h3>
            <div className="group relative overflow-hidden">
              <Document file="/resume.pdf">
                <Page pageNumber={1} height={previewHeight} renderAnnotationLayer={false} renderTextLayer={false} className="[&_canvas]:block [&_canvas]:max-w-full" />
              </Document>
              <a
                href="/resume.pdf"
                download
                aria-label="Download resume"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 border border-dark bg-cream px-4.5 py-2 text-[0.72rem] tracking-[0.14em] whitespace-nowrap text-dark uppercase no-underline transition-[background-color,color] duration-200 hover:bg-dark hover:text-cream"
              >
                Download
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3">
            <h3 className="font-serif text-[clamp(16px,2vw,22px)] tracking-[0.06em] text-terra uppercase">Headshot</h3>
            <div className="group relative overflow-hidden">
              <Document file="/IMG_6221.pdf">
                <Page pageNumber={1} height={previewHeight} renderAnnotationLayer={false} renderTextLayer={false} className="[&_canvas]:block [&_canvas]:max-w-full" />
              </Document>
              <a
                href="/IMG_6221.pdf"
                download="Isabelle-Usuquen-Headshot.pdf"
                aria-label="Download headshot"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 border border-dark bg-cream px-4.5 py-2 text-[0.72rem] tracking-[0.14em] whitespace-nowrap text-dark uppercase no-underline transition-[background-color,color] duration-200 hover:bg-dark hover:text-cream"
              >
                Download
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div className="border-y-4 border-terra bg-cream py-12 text-center max-md:py-8">
      <h2 className="font-serif text-[clamp(40px,7vw,88px)] leading-none font-normal tracking-[0.08em] text-terra uppercase">
        Upcoming&hellip;
      </h2>
    </div>

    <section className="bg-white px-12 py-20 text-dark max-md:px-6 max-md:py-14">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 text-center">
        <div className="flex w-full max-w-200 flex-col items-center gap-4 border border-terra/30 bg-cream/40 px-10 py-10 max-sm:px-6 max-sm:py-8">
          <h3 className="font-serif text-[clamp(26px,3.5vw,44px)] leading-tight font-normal tracking-[0.02em] text-terra">
            Songs for a New World
          </h3>
          <p className="text-[0.9rem] tracking-[0.16em] text-dark/80 uppercase italic">
            As Woman III
          </p>
          <span className="block h-px w-24 bg-rose" />
          <p className="text-[0.85rem] tracking-[0.18em] text-dark/80 uppercase">
            January 28th &ndash; 31st, 2027
          </p>
          <p className="text-[0.85rem] tracking-[0.18em] text-dark/80 uppercase">
            Near West Theatre, Cleveland, OH
          </p>
        </div>
      </div>
    </section>
    </>
  )
}
