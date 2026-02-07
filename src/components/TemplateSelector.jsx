import React, { useRef } from 'react'

/**
 * TemplateSelector
 * - Shows a list of available card templates.
 * - The currently selected template is highlighted.
 */
const TemplateSelector = ({
  templates,
  selectedTemplateId,
  onChangeTemplate,
}) => {
  const scrollRef = useRef(null)

  const scrollByCard = (direction) => {
    const container = scrollRef.current
    if (!container) return
    const firstCard = container.querySelector('[data-template-card]')
    if (!firstCard) return

    const cardWidth = firstCard.getBoundingClientRect().width
    const offset = direction === 'next' ? cardWidth + 16 : -cardWidth - 16
    container.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <div className="space-y-2">
      <h2 className="text-sm font-semibold text-gray-700">
        Card Template
      </h2>
      <p className="text-[11px] text-gray-500">
        Swipe or use the arrows to browse card styles.
      </p>

      <div className="flex items-center gap-2">
        {/* Prev button */}
        <button
          type="button"
          onClick={() => scrollByCard('prev')}
          className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-pink-200 bg-white text-rose-500 hover:bg-rose-50 hover:border-rose-400 transition-colors"
          aria-label="Previous template"
        >
          ‹
        </button>

        {/* Carousel strip */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-x-auto scrollbar-thin scrollbar-thumb-pink-200 scrollbar-track-transparent"
        >
          <div className="flex gap-3 pb-1">
            {templates.map((tpl) => {
              const isSelected = tpl.id === selectedTemplateId

              return (
                <button
                  key={tpl.id}
                  type="button"
                  data-template-card
                  onClick={() => onChangeTemplate(tpl.id)}
                  className={`group relative flex w-48 min-w-[11rem] max-w-[11rem] flex-col rounded-2xl border bg-white/80 text-left transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none ${
                    isSelected
                      ? 'border-rose-500 ring-2 ring-rose-300 shadow-lg'
                      : 'border-pink-100'
                  }`}
                >
                  {/* Mini card preview */}
                  <div className="p-2.5 pb-2">
                    <div
                      className={`relative w-full rounded-xl overflow-hidden ${tpl.className} h-20`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                    </div>
                  </div>

                  {/* Text info */}
                  <div className="px-3 pb-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-rose-600">
                        {tpl.name}
                      </span>
                      {isSelected && (
                        <span className="inline-flex items-center rounded-full bg-rose-500 px-2 py-0.5 text-[9px] font-semibold text-white shadow-sm">
                          Selected
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] leading-snug text-gray-600">
                      {tpl.description}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Next button */}
        <button
          type="button"
          onClick={() => scrollByCard('next')}
          className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-pink-200 bg-white text-rose-500 hover:bg-rose-50 hover:border-rose-400 transition-colors"
          aria-label="Next template"
        >
          ›
        </button>
      </div>
    </div>
  )
}

export default TemplateSelector

