import React, { useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import CardEditor from './components/CardEditor.jsx'
import CardPreview from './components/CardPreview.jsx'
import './App.css'

/**
 * App
 * - Holds the main state of the card (template, message, font, etc.)
 * - Renders the editor on the left and the live card preview on the right.
 * - Provides "Download Card" functionality using html2canvas.
 */
function App() {
  // Card state
  const [selectedTemplateId, setSelectedTemplateId] = useState('hearts')
  const [message, setMessage] = useState("Happy Valentine’s Day, my love!")
  const [toName, setToName] = useState('')
  const [fromName, setFromName] = useState('')
  const [fontFamily, setFontFamily] = useState('romantic')
  const [fontSize, setFontSize] = useState(26)
  const [textColor, setTextColor] = useState('#ffffff')
  const [customBgStart, setCustomBgStart] = useState('#fb7185')
  const [customBgEnd, setCustomBgEnd] = useState('#f97316')
  const [stickerMode, setStickerMode] = useState('auto') // 'auto' | 'none' | 'custom'
  const [selectedStickers, setSelectedStickers] = useState([]) // e.g. ['hearts', 'roses'] when mode is 'custom'

  // Ref to the card preview DOM node for html2canvas
  const cardRef = useRef(null)

  // Template definitions used by both editor and preview
  const templates = [
    {
      id: 'hearts',
      name: 'Sweet Hearts',
      description: 'Soft pink background with floating hearts.',
      className: 'template-hearts',
    },
    {
      id: 'roses',
      name: 'Rosy Romance',
      description: 'Deep rose and wine gradient for a passionate vibe.',
      className: 'template-roses',
    },
    {
      id: 'sunset',
      name: 'Sunset Love',
      description: 'Warm sunset tones with a dreamy feel.',
      className: 'template-sunset',
    },
    {
      id: 'starry',
      name: 'Starry Night',
      description: 'Romantic purple sky with dreamy stars.',
      className: 'template-starry',
    },
    {
      id: 'chocolate',
      name: 'Chocolate Delight',
      description: 'Warm chocolate browns with golden glow.',
      className: 'template-chocolate',
    },
    {
      id: 'pastel',
      name: 'Pastel Dream',
      description: 'Soft pastel rainbow for a cute, dreamy look.',
      className: 'template-pastel',
    },
    {
      id: 'minimal',
      name: 'Minimal Love',
      description: 'Clean light card with a subtle pink border.',
      className: 'template-minimal',
    },
    {
      id: 'custom',
      name: 'Custom',
      description: 'Pick your own colors for a unique card.',
      className: 'template-custom',
    },
  ]

  /**
   * Handle download button click.
   * Uses html2canvas to turn the card DOM node into a PNG image download.
   */
  const handleDownload = async () => {
    if (!cardRef.current) return

    try {
      // Use device pixel ratio for sharp exports on phones (2x, 3x); cap at 3 to avoid memory issues
      const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
      const scale = Math.min(3, Math.max(2, dpr))

      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: null,
        scale,
        scrollX: 0,
        scrollY: 0,
      })

      const dataUrl = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = 'valentines-card.png'
      link.click()
    } catch (err) {
      console.error('Error generating image:', err)
      alert(
        `Sorry, something went wrong while generating the card image.\n\nDetails: ${
          err?.message || err
        }`,
      )
    }
  }

  return (
    <div className="min-h-screen flex items-start justify-center px-2 py-3 md:px-4 md:py-6">
      <div className="w-full max-w-5xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-pink-100/80 p-3 md:p-4 lg:p-5">
        <h1 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-center mb-1.5 md:mb-2 bg-gradient-to-r from-rose-600 via-pink-500 to-rose-500 bg-clip-text text-transparent">
          Valentine&apos;s Day Love Card Creator
        </h1>
        <div className="flex justify-center mb-2.5 md:mb-3">
          <div className="inline-flex items-center gap-1 text-rose-400 text-lg md:text-xl">
            <span>♥</span>
            <span>♥</span>
            <span>♥</span>
          </div>
        </div>
        <p className="text-[10px] md:text-[11px] text-center text-gray-600 mb-3 md:mb-4 px-2">
          Create, preview, and download your digital Valentine&apos;s card.
        </p>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 items-stretch">
          {/* Left side: editor controls */}
          <div className="w-full lg:w-1/2">
            <CardEditor
              templates={templates}
              selectedTemplateId={selectedTemplateId}
              onChangeTemplate={setSelectedTemplateId}
              message={message}
              onChangeMessage={setMessage}
              toName={toName}
              onChangeToName={setToName}
              fromName={fromName}
              onChangeFromName={setFromName}
              customBgStart={customBgStart}
              onChangeCustomBgStart={setCustomBgStart}
              customBgEnd={customBgEnd}
              onChangeCustomBgEnd={setCustomBgEnd}
              stickerMode={stickerMode}
              onChangeStickerMode={setStickerMode}
              selectedStickers={selectedStickers}
              onChangeSelectedStickers={setSelectedStickers}
              fontFamily={fontFamily}
              onChangeFontFamily={setFontFamily}
              fontSize={fontSize}
              onChangeFontSize={setFontSize}
              textColor={textColor}
              onChangeTextColor={setTextColor}
            />

            <button
              onClick={handleDownload}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold py-3 px-5 transition-colors shadow-lg shadow-rose-200"
            >
              Download Card as PNG
              <span aria-hidden="true">📥</span>
            </button>
          </div>

          {/* Right side: card preview */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <CardPreview
              ref={cardRef}
              templates={templates}
              selectedTemplateId={selectedTemplateId}
              message={message}
              toName={toName}
              fromName={fromName}
              customBgStart={customBgStart}
              customBgEnd={customBgEnd}
              fontFamily={fontFamily}
              fontSize={fontSize}
              textColor={textColor}
              stickerMode={stickerMode}
              selectedStickers={selectedStickers}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
