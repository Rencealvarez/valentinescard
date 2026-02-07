import React, { forwardRef, useMemo } from 'react'

/**
 * CardPreview
 * - Displays the final card design.
 * - This is the element captured by html2canvas.
 * - Wrapped in forwardRef so the parent (App) can access the DOM node.
 */
const CardPreview = forwardRef(
  (
    {
      templates,
      selectedTemplateId,
      message,
      toName,
      fromName,
      customBgStart,
      customBgEnd,
      fontFamily,
      fontSize,
      textColor,
      stickerMode,
      selectedStickers,
    },
    ref,
  ) => {
    // Find the selected template definition
    const template = useMemo(
      () => templates.find((t) => t.id === selectedTemplateId) || templates[0],
      [templates, selectedTemplateId],
    )

    // Map our logical font names to CSS font-family
    const fontClassMap = {
      romantic: 'font-["Dancing_Script",cursive]',
      greatVibes: 'font-["Great_Vibes",cursive]',
      pacifico: 'font-["Pacifico",cursive]',
      satisfy: 'font-["Satisfy",cursive]',
      caveat: 'font-["Caveat",cursive]',
      handwritten: 'font-["Comic_Neue",cursive]',
      playfair: 'font-["Playfair_Display",serif]',
      cormorant: 'font-["Cormorant_Garamond",serif]',
      quicksand: 'font-["Quicksand",sans-serif]',
      classic: 'font-serif',
    }
    const fontClass = fontClassMap[fontFamily] ?? fontClassMap.romantic

    return (
      <div className="w-full flex justify-center">
        {/* Outer wrapper used for centering and responsive scaling */}
        <div className="card-shadow rounded-[20px] md:rounded-[24px] bg-white/80 border border-pink-100 p-2 md:p-3">
          {/* This is the actual card element captured by html2canvas */}
          <div
            ref={ref}
            className={`relative rounded-[24px] overflow-hidden ${template.className}`}
            style={{
              // Extra compact so editor + preview can fit in one viewport on laptops
              width: 240,
              height: 360,
              ...(selectedTemplateId === 'custom'
                ? {
                    background: `linear-gradient(135deg, ${customBgStart}, ${customBgEnd})`,
                  }
                : {}),
            }}
          >
            {/* Decorative elements: auto = one template-based layer; custom = all selected stickers */}
            {stickerMode === 'auto' && (
              <DecorativeLayer variant={template.id} />
            )}
            {stickerMode === 'custom' &&
              selectedStickers.map((id) => (
                <DecorativeLayer key={id} variant={id} />
              ))}

            {/* Card content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 py-4 md:px-8 md:py-6">
              {toName && (
                <div
                  className="mb-1 text-[10px] font-medium tracking-wide drop-shadow-sm"
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                >
                  To {toName}
                </div>
              )}
              <div
                className="mb-2 text-[9px] font-semibold uppercase tracking-[0.3em] drop-shadow-sm"
                style={{ color: 'rgba(255,255,255,0.8)' }}
              >
                My Valentine
              </div>

              <p
                className={`${fontClass} drop-shadow-md`}
                style={{
                  fontSize: `${fontSize}px`,
                  color: textColor,
                  lineHeight: 1.3,
                  whiteSpace: 'pre-wrap', // preserve line breaks from textarea
                  maxWidth: '100%',
                }}
              >
                {message}
              </p>

              {fromName && (
                <div
                  className="mt-4 text-[10px] drop-shadow-sm"
                  style={{ color: 'rgba(255,255,255,0.85)' }}
                >
                  With love, {fromName}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  },
)

/**
 * DecorativeLayer
 * - Adds different floating shapes based on the selected template
 * - purely visual; not interactive
 */
const DecorativeLayer = ({ variant }) => {
  if (variant === 'none') return null

  const key = variant

  if (key === 'hearts') {
    return (
      <>
        <span className="absolute -top-6 -left-4 text-5xl opacity-60">
          ❤️
        </span>
        <span className="absolute top-10 -right-2 text-4xl opacity-70 rotate-12">
          💕
        </span>
        <span className="absolute bottom-10 left-4 text-3xl opacity-70 -rotate-6">
          💖
        </span>
        <span className="absolute -bottom-4 right-6 text-5xl opacity-60">
          ❤️
        </span>
      </>
    )
  }

  if (key === 'roses' || key === 'chocolate') {
    return (
      <>
        <span className="absolute -top-4 left-6 text-4xl opacity-70">
          🌹
        </span>
        <span className="absolute top-16 right-10 text-3xl opacity-70">
          🌹
        </span>
        <span className="absolute bottom-12 left-12 text-4xl opacity-70">
          🌹
        </span>
        <span className="absolute -bottom-4 right-8 text-3xl opacity-70">
          🌹
        </span>
      </>
    )
  }

  if (key === 'softBorder') {
    return (
      <>
        <div className="absolute inset-2 rounded-[22px] border border-white/60" />
      </>
    )
  }

  if (key === 'laceBorder') {
    return (
      <>
        <div className="absolute inset-3 rounded-[22px] border-2 border-dashed border-white/70" />
      </>
    )
  }

  if (key === 'banner') {
    return (
      <div className="absolute top-0 inset-x-0 h-12 bg-white/15 backdrop-blur-sm flex items-center justify-center text-[10px] tracking-[0.25em] text-white/90 uppercase">
        ❤️ Happy Valentine&apos;s Day ❤️
      </div>
    )
  }

  if (key === 'loveLetter') {
    return (
      <>
        <span className="absolute top-4 left-6 text-2xl opacity-85">💌</span>
        <span className="absolute bottom-6 right-6 text-3xl opacity-85">💌</span>
      </>
    )
  }

  if (key === 'teddy') {
    return (
      <>
        <span className="absolute bottom-4 left-6 text-3xl opacity-90">🧸</span>
      </>
    )
  }

  if (key === 'ring') {
    return (
      <>
        <span className="absolute bottom-5 right-8 text-3xl opacity-90">💍</span>
      </>
    )
  }

  // Sunset, starry, pastel, custom, etc.: use sparkles by default
  return (
    <>
      <span className="absolute -top-4 left-10 text-3xl opacity-80">
        ✨
      </span>
      <span className="absolute top-20 right-6 text-2xl opacity-80">
        ✨
      </span>
      <span className="absolute bottom-16 left-6 text-3xl opacity-80">
        ✨
      </span>
      <span className="absolute -bottom-2 right-10 text-2xl opacity-80">
        ✨
      </span>
    </>
  )
}

export default CardPreview

