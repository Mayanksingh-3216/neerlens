import { useRef } from 'react'
import { Download, Image as ImageIcon } from 'lucide-react'

const SAFE = new Set(['WITHIN_STATED_RANGE', 'WITHIN_ACCEPTABLE_LIMIT', 'WITHIN_STATED_LIMIT'])
const statusText = {
  WITHIN_STATED_RANGE: 'Within stated range',
  WITHIN_ACCEPTABLE_LIMIT: 'Within acceptable limit',
  WITHIN_STATED_LIMIT: 'Within stated limit',
  ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE: 'Above acceptable within permissible',
  ABOVE_DISPLAYED_PERMISSIBLE_LIMIT: 'Above displayed permissible limit',
  ABOVE_STATED_LIMIT: 'Above stated limit',
  OUTSIDE_STATED_RANGE: 'Outside stated range',
}

export default function WaterResultVisual({ result, t }) {
  const svgRef = useRef(null)
  const comparisons = (result?.comparisons || []).slice(0, 8)
  const unassessed = new Set(['NOT_ASSESSED_NO_REFERENCE'])
  const attention = comparisons.filter((item) => !SAFE.has(item.status) && !unassessed.has(item.status))
  const urgent = comparisons.some((item) => ['ABOVE_DISPLAYED_PERMISSIBLE_LIMIT', 'ABOVE_STATED_LIMIT', 'OUTSIDE_STATED_RANGE'].includes(item.status))
  const accent = urgent ? '#f0a08b' : attention.length ? '#f2c477' : '#63dbc3'
  const title = attention.length ? t('Review the flagged parameters') : unassessed.length ? t('Some parameters require reference review') : t('Parameter review snapshot')
  const reportLabel = result?.data_origin === 'demo' ? t('Simulated demo') : t('User-entered report')

  function downloadVisual() {
    if (!svgRef.current) return
    const source = new XMLSerializer().serializeToString(svgRef.current)
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `neerlens-${result?.report_id?.slice(0, 8) || 'water'}-visual.svg`
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    // Give the browser time to start the download before releasing the blob URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const tileX = [390, 548, 706, 864]
  return (
    <section className="result-visual-card" aria-label={t('Parameter review visual')}>
      <div className="result-visual-heading">
        <div>
          <div className="eyebrow"><ImageIcon size={14} /> {t('GENERATED RESULT VISUAL')}</div>
          <h3>{t('Your water report, visualised')}</h3>
          <p>{t('A visual summary generated from this report’s entered readings and comparison results.')}</p>
        </div>
        <button className="visual-download-button" type="button" onClick={downloadVisual}>
          <Download size={15} /> {t('Download visual card')}
        </button>
      </div>
      <div className="result-visual-art">
        <svg ref={svgRef} width="1080" height="520" viewBox="0 0 1080 520" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="nl-visual-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0b2939" />
              <stop offset="55%" stopColor="#0f5962" />
              <stop offset="100%" stopColor="#137d78" />
            </linearGradient>
            <linearGradient id="nl-drop-fill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#eafff8" />
              <stop offset="55%" stopColor="#75e2ca" />
              <stop offset="100%" stopColor="#18a99a" />
            </linearGradient>
            <radialGradient id="nl-glow"><stop offset="0%" stopColor="#ffffff" stopOpacity=".24"/><stop offset="100%" stopColor="#ffffff" stopOpacity="0"/></radialGradient>
          </defs>
          <rect width="1080" height="520" rx="24" fill="url(#nl-visual-bg)" />
          <circle cx="110" cy="10" r="230" fill="url(#nl-glow)" />
          <circle cx="1035" cy="390" r="260" fill="url(#nl-glow)" />
          <path d="M0 294 C140 245 205 326 340 285 S560 260 690 302 S915 330 1080 262 L1080 390 L0 390 Z" fill="#ffffff" opacity=".055" />
          <path d="M0 320 C150 271 220 345 370 308 S620 280 770 319 S940 330 1080 295" fill="none" stroke="#c6fff1" strokeOpacity=".24" strokeWidth="3" />
          <circle cx="205" cy="190" r="124" fill="#ffffff" opacity=".06" />
          <path d="M205 78 C177 130 112 190 112 245 C112 300 153 340 205 340 C257 340 298 300 298 245 C298 190 233 130 205 78 Z" fill="url(#nl-drop-fill)" stroke="#e5fff8" strokeOpacity=".8" strokeWidth="3" />
          <path d="M159 246 C184 224 224 225 253 246 C232 270 180 277 159 246 Z" fill="#effffb" opacity=".66" />
          <path d="M169 204 C177 175 194 151 208 137" fill="none" stroke="#ffffff" strokeOpacity=".8" strokeWidth="9" strokeLinecap="round" />
          <circle cx="88" cy="108" r="7" fill="#d6fff5" opacity=".8" /><circle cx="320" cy="113" r="5" fill="#d6fff5" opacity=".65" /><circle cx="332" cy="292" r="9" fill="#d6fff5" opacity=".45" />
          <text x="390" y="65" fill="#b9e9df" fontFamily="Arial, sans-serif" fontSize="15" letterSpacing="3">NEERLENS · WATER EVIDENCE</text>
          <text x="390" y="111" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="29" fontWeight="700">{title}</text>
          <text x="390" y="141" fill="#d0e9e4" fontFamily="Arial, sans-serif" fontSize="15">{attention.length ? `${attention.length} ${t('parameter(s) need attention in this limited comparison.')}` : unassessed.length ? `${unassessed.length} ${t('parameter(s) need a reference review.')}` : t('No threshold flags in the parameters displayed.')}</text>
          <rect x="390" y="165" width="630" height="1" fill="#ffffff" opacity=".2" />
          {comparisons.map((item, index) => {
            const x = tileX[index % 4]
            const y = index < 4 ? 188 : 326
            const good = SAFE.has(item.status)
            const notAssessed = unassessed.has(item.status)
            const tileColor = notAssessed ? '#c5d1d5' : good ? '#78e0bf' : item.status === 'ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE' ? '#f4c979' : '#f0a08b'
            const readableValue = `${item.value} ${item.unit || ''}`.trim()
            return (
              <g key={item.parameter}>
                <rect x={x} y={y} width="146" height="120" rx="13" fill="#ffffff" opacity=".085" stroke="#ffffff" strokeOpacity=".14" />
                <circle cx={x + 18} cy={y + 22} r="5" fill={tileColor} />
                <text x={x + 30} y={y + 27} fill="#c8eae2" fontFamily="Arial, sans-serif" fontSize="12">{t(item.label).slice(0, 16)}</text>
                <text x={x + 14} y={y + 68} fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="23" fontWeight="700">{readableValue.slice(0, 15)}</text>
                <text x={x + 14} y={y + 94} fill={tileColor} fontFamily="Arial, sans-serif" fontSize="10">{t(statusText[item.status] || (notAssessed ? 'Reference not configured' : 'Not analysed')).slice(0, 23)}</text>
              </g>
            )
          })}
          {comparisons.length === 0 && <text x="390" y="240" fill="#ffffff" fontFamily="Arial, sans-serif" fontSize="18">{t('No readings available for this visual.')}</text>}
          <text x="390" y="492" fill="#c2e6df" fontFamily="Arial, sans-serif" fontSize="12">{comparisons.length} {t('report parameters displayed')} · {reportLabel}</text>
          <text x="1020" y="492" fill="#c2e6df" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="12">{t('Not a safety certificate')}</text>
        </svg>
      </div>
      <div className="result-visual-foot"><span><i style={{ background: accent }} />{title}</span><span>{t('This visual summarises entered data; it does not certify drinking-water safety.')}</span></div>
    </section>
  )
}
