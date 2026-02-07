import React from 'react'

/**
 * TextControls
 * - Allows user to change font family, font size, and text color.
 * - Updates are passed back up via props so the preview updates live.
 */
const TextControls = ({
  fontFamily,
  onChangeFontFamily,
  fontSize,
  onChangeFontSize,
  textColor,
  onChangeTextColor,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 bg-pink-50/80 border border-pink-100 rounded-xl p-3 md:p-4">
      {/* Font family selector */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-gray-700">
          Font Family
        </label>
        <select
          value={fontFamily}
          onChange={(e) => onChangeFontFamily(e.target.value)}
          className="w-full rounded-lg border border-pink-200 bg-white px-2 py-1.5 text-sm focus:ring-2 focus:ring-rose-400 focus:border-rose-400"
        >
          <option value="romantic">Romantic Script (Dancing Script)</option>
          <option value="greatVibes">Elegant Script (Great Vibes)</option>
          <option value="pacifico">Playful Script (Pacifico)</option>
          <option value="satisfy">Casual Script (Satisfy)</option>
          <option value="caveat">Handwritten (Caveat)</option>
          <option value="handwritten">Playful (Comic Neue)</option>
          <option value="playfair">Classic Serif (Playfair Display)</option>
          <option value="cormorant">Elegant Serif (Cormorant Garamond)</option>
          <option value="quicksand">Soft Rounded (Quicksand)</option>
          <option value="classic">System Serif</option>
        </select>
      </div>

      {/* Font size slider */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-gray-700">
          Font Size ({fontSize}px)
        </label>
        <input
          type="range"
          min={16}
          max={40}
          value={fontSize}
          onChange={(e) => onChangeFontSize(Number(e.target.value))}
          className="w-full accent-rose-500"
        />
      </div>

      {/* Text color picker */}
      <div className="space-y-1 md:col-span-2">
        <label className="block text-sm font-semibold text-gray-700">
          Text Color
        </label>
        <div className="flex items-center gap-3">
          <input
            type="color"
            value={textColor}
            onChange={(e) => onChangeTextColor(e.target.value)}
            className="h-9 w-12 rounded border border-pink-200 cursor-pointer"
          />
          <input
            type="text"
            value={textColor}
            onChange={(e) => onChangeTextColor(e.target.value)}
            className="flex-1 rounded-lg border border-pink-200 bg-white px-2 py-1 text-sm focus:ring-2 focus:ring-rose-400 focus:border-rose-400"
          />
        </div>
        <p className="mt-1 text-xs text-gray-500">
          You can use the color picker or type a hex code (e.g. #ffffff).
        </p>
      </div>
    </div>
  )
}

export default TextControls

