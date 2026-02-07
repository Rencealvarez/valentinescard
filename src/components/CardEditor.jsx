import React from 'react'
import TemplateSelector from './TemplateSelector.jsx'
import TextControls from './TextControls.jsx'

/**
 * CardEditor
 * - Groups all the controls for editing the card.
 * - Delegates template selection and text styling to child components.
 */
const CardEditor = ({
  templates,
  selectedTemplateId,
  onChangeTemplate,
  message,
  onChangeMessage,
  toName,
  onChangeToName,
  fromName,
  onChangeFromName,
  customBgStart,
  onChangeCustomBgStart,
  customBgEnd,
  onChangeCustomBgEnd,
  stickerMode,
  onChangeStickerMode,
  selectedStickers,
  onChangeSelectedStickers,
  fontFamily,
  onChangeFontFamily,
  fontSize,
  onChangeFontSize,
  textColor,
  onChangeTextColor,
}) => {
  const presets = [
    'Happy Valentine’s Day, my love!',
    'Every day with you feels like Valentine’s Day.',
    'You are my favorite person and my forever Valentine.',
    'I love you more than words can say.',
  ]

  return (
    <div className="space-y-4">
      {/* Names */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label
            className="block text-sm font-semibold text-gray-700 mb-1"
            htmlFor="toName"
          >
            To
          </label>
          <input
            id="toName"
            type="text"
            value={toName}
            onChange={(e) => onChangeToName(e.target.value)}
            placeholder="Your Valentine’s name"
            className="w-full rounded-xl border border-pink-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 px-3 py-1.5 text-sm bg-white/80"
          />
        </div>
        <div>
          <label
            className="block text-sm font-semibold text-gray-700 mb-1"
            htmlFor="fromName"
          >
            From
          </label>
          <input
            id="fromName"
            type="text"
            value={fromName}
            onChange={(e) => onChangeFromName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-pink-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 px-3 py-1.5 text-sm bg-white/80"
          />
        </div>
      </div>

      {/* Message input area */}
      <div>
        <label
          className="block text-sm font-semibold text-gray-700 mb-1"
          htmlFor="message"
        >
          Love Message
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => onChangeMessage(e.target.value)}
          rows={3}
          className="w-full rounded-xl border border-pink-200 focus:ring-2 focus:ring-rose-400 focus:border-rose-400 px-3 py-2 text-sm md:text-base resize-vertical bg-white/80"
          placeholder="Write something sweet and romantic..."
        />
        {/* Preset chips */}
        <div className="mt-2 flex flex-wrap gap-2">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onChangeMessage(preset)}
              className="rounded-full border border-pink-200 bg-pink-50/70 px-3 py-1 text-[11px] text-rose-700 hover:border-rose-400 hover:bg-rose-50 transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Text style controls */}
      <TextControls
        fontFamily={fontFamily}
        onChangeFontFamily={onChangeFontFamily}
        fontSize={fontSize}
        onChangeFontSize={onChangeFontSize}
        textColor={textColor}
        onChangeTextColor={onChangeTextColor}
      />

      {/* Sticker / emoji style — multi-select: pick as many as you want */}
      <div className="space-y-1">
        <p className="text-sm font-semibold text-gray-700">
          Stickers &amp; Decorations
        </p>
        <p className="text-xs text-gray-500 mb-1.5">
          Choose &quot;Match Template&quot; or &quot;None&quot;, or pick any combination below — all selected will appear on the card.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onChangeStickerMode('auto')}
            className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
              stickerMode === 'auto'
                ? 'border-rose-500 bg-rose-500 text-white'
                : 'border-pink-200 bg-white text-rose-700 hover:border-rose-400 hover:bg-rose-50'
            }`}
          >
            Match Template
          </button>
          <button
            type="button"
            onClick={() => onChangeStickerMode('none')}
            className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
              stickerMode === 'none'
                ? 'border-rose-500 bg-rose-500 text-white'
                : 'border-pink-200 bg-white text-rose-700 hover:border-rose-400 hover:bg-rose-50'
            }`}
          >
            None
          </button>
          {[
            { id: 'hearts', label: 'Hearts 💕' },
            { id: 'roses', label: 'Roses 🌹' },
            { id: 'sparkles', label: 'Sparkles ✨' },
            { id: 'softBorder', label: 'Soft Border' },
            { id: 'laceBorder', label: 'Lace Border' },
            { id: 'banner', label: 'Ribbon Banner' },
            { id: 'loveLetter', label: 'Love Letters 💌' },
            { id: 'teddy', label: 'Teddy 🧸' },
            { id: 'ring', label: 'Rings 💍' },
          ].map((opt) => {
            const isSelected = stickerMode === 'custom' && selectedStickers.includes(opt.id)
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  if (stickerMode !== 'custom') {
                    onChangeStickerMode('custom')
                    onChangeSelectedStickers([opt.id])
                  } else if (selectedStickers.includes(opt.id)) {
                    onChangeSelectedStickers(selectedStickers.filter((s) => s !== opt.id))
                  } else {
                    onChangeSelectedStickers([...selectedStickers, opt.id])
                  }
                }}
                className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                  isSelected
                    ? 'border-rose-500 bg-rose-500 text-white'
                    : 'border-pink-200 bg-white text-rose-700 hover:border-rose-400 hover:bg-rose-50'
                }`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Custom background controls (only visible when "Custom" template is selected) */}
      {selectedTemplateId === 'custom' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-pink-50/70 border border-pink-100 rounded-xl p-3">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Custom Background From
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customBgStart}
                onChange={(e) => onChangeCustomBgStart(e.target.value)}
                className="h-9 w-12 rounded border border-pink-200 cursor-pointer"
              />
              <input
                type="text"
                value={customBgStart}
                onChange={(e) => onChangeCustomBgStart(e.target.value)}
                className="flex-1 rounded-lg border border-pink-200 bg-white px-2 py-1 text-sm focus:ring-2 focus:ring-rose-400 focus:border-rose-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Custom Background To
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={customBgEnd}
                onChange={(e) => onChangeCustomBgEnd(e.target.value)}
                className="h-9 w-12 rounded border border-pink-200 cursor-pointer"
              />
              <input
                type="text"
                value={customBgEnd}
                onChange={(e) => onChangeCustomBgEnd(e.target.value)}
                className="flex-1 rounded-lg border border-pink-200 bg-white px-2 py-1 text-sm focus:ring-2 focus:ring-rose-400 focus:border-rose-400"
              />
            </div>
          </div>
        </div>
      )}

      {/* Template selection */}
      <TemplateSelector
        templates={templates}
        selectedTemplateId={selectedTemplateId}
        onChangeTemplate={onChangeTemplate}
      />
    </div>
  )
}

export default CardEditor

