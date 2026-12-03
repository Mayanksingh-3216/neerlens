import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity,
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  CircleAlert,
  CircleHelp,
  ClipboardCheck,
  CloudUpload,
  Database,
  Droplet,
  FileCheck2,
  FileSearch,
  FileText,
  Fingerprint,
  FlaskConical,
  Info,
  LoaderCircle,
  Languages,
  MapPin,
  Menu,
  Microscope,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Waves,
  X,
} from 'lucide-react'
import { analyzeReport, extractPdf, getHealth, listReports, deleteReport, explainHomeCheck } from './lib/api'
import { useLanguage } from './lib/i18n.jsx'
import WaterResultVisual from './components/WaterResultVisual'

const emptyReadings = { ph: '', tds: '', fluoride: '', nitrate: '', iron: '', arsenic: '', lead: '', hardness: '' }
const demoReadings = { ph: '7.2', tds: '420', fluoride: '0.7', nitrate: '18', iron: '0.24', arsenic: '0.008', lead: '0.003', hardness: '180' }
const parameterMeta = [
  { key: 'ph', label: 'pH', unit: 'pH units', hint: '6.5–8.5 stated range' },
  { key: 'tds', label: 'TDS', unit: 'mg/L', hint: '500 mg/L acceptable reference' },
  { key: 'fluoride', label: 'Fluoride', unit: 'mg/L', hint: '1.0 mg/L acceptable reference' },
  { key: 'nitrate', label: 'Nitrate', unit: 'mg/L', hint: '45 mg/L stated limit' },
  { key: 'iron', label: 'Iron', unit: 'mg/L', hint: 'Display only · reference review required' },
  { key: 'arsenic', label: 'Arsenic', unit: 'mg/L', hint: 'Display only · reference review required' },
  { key: 'lead', label: 'Lead', unit: 'mg/L', hint: 'Display only · reference review required' },
  { key: 'hardness', label: 'Total hardness', unit: 'mg/L', hint: 'Display only · reference review required' },
]

const navItems = [
  { id: 'overview', label: 'Overview', icon: Activity },
  { id: 'analysis', label: 'Analyse a report', icon: FileSearch },
  { id: 'evidence', label: 'Evidence engine', icon: ShieldCheck },
  { id: 'homecheck', label: 'No-kit home check', icon: Waves },
  { id: 'history', label: 'Report history', icon: ClipboardCheck },
]

function StatusPill({ status }) {
  const { t } = useLanguage()
  const safe = ['WITHIN_STATED_RANGE', 'WITHIN_ACCEPTABLE_LIMIT', 'WITHIN_STATED_LIMIT'].includes(status)
  const moderate = status === 'ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE'
  const statusLabels = {
    NOT_ASSESSED_NO_REFERENCE: 'Reference not configured — review required',
    WITHIN_STATED_RANGE: 'Within stated range',
    WITHIN_ACCEPTABLE_LIMIT: 'Within acceptable limit',
    WITHIN_STATED_LIMIT: 'Within stated limit',
    ABOVE_ACCEPTABLE_WITHIN_PERMISSIBLE: 'Above acceptable within permissible',
    ABOVE_DISPLAYED_PERMISSIBLE_LIMIT: 'Above displayed permissible limit',
    ABOVE_STATED_LIMIT: 'Above stated limit',
    OUTSIDE_STATED_RANGE: 'Outside stated range',
  }
  const label = t(statusLabels[status] || 'Not analysed')
  const neutral = status === 'NOT_ASSESSED_NO_REFERENCE'
  return <span className={`status-pill ${neutral ? 'status-neutral' : safe ? 'status-good' : moderate ? 'status-warn' : 'status-alert'}`}>{label}</span>
}

function Sidebar({ active, onNavigate, open, onClose }) {
  const { t } = useLanguage()
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label={t("Close menu")} onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><Droplet size={22} fill="currentColor" strokeWidth={1.5} /></div>
          <div><div className="brand-name">neerlens<span>.</span></div><div className="brand-caption">{t("WATER INTELLIGENCE")}</div></div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label={t("Close navigation")}><X size={19} /></button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-avatar">A</div>
          <div className="workspace-copy"><strong>{t("Ahmedabad pilot")}</strong><span>{t("Community workspace")}</span></div>
          <ChevronDown size={15} className="muted-icon" />
        </div>

        <div className="nav-section-label">{t("WORKSPACE")}</div>
        <nav className="side-nav" aria-label={t("Main navigation")}>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-item ${active === id ? 'nav-item-active' : ''}`} onClick={() => { onNavigate(id); onClose() }}>
              <Icon size={18} strokeWidth={1.8} /><span>{t(label)}</span>
              {id === 'analysis' && <span className="nav-new-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-spacer" />
        <div className="sdg-card">
          <div className="sdg-card-top"><span className="sdg-icon"><Droplet size={15} /></span><span>{t("OUR FOCUS")}</span></div>
          <strong>{t("Clean water starts with clear evidence.")}</strong>
          <p>{t("Aligned with UN Sustainable Development Goal 6.")}</p>
          <div className="sdg-progress"><span /></div>
          <div className="sdg-foot"><span>SDG 06</span><span>{t("Clean water & sanitation")}</span></div>
        </div>
        <div className="sidebar-user">
          <div className="user-avatar">NL</div>
          <div className="user-copy"><strong>{t("NeerLens workspace")}</strong><span>{t("Prototype edition")}</span></div>
          <span className="more-button" aria-hidden="true">•••</span>
        </div>
      </aside>
    </>
  )
}

function Header({ onMenu, activeNav }) {
  const { t, lang, setLang, languages } = useLanguage()
  const currentPage = navItems.find((item) => item.id === activeNav)?.label || 'Overview'
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" onClick={onMenu} aria-label={t("Open menu")}><Menu size={20} /></button>
        <div className="breadcrumb">{t("Workspace")} <span>/</span> <strong>{t(currentPage)}</strong></div>
      </div>
      <div className="topbar-actions">
        <div className="environment-tag"><span /> {t("LIVE PREVIEW")}</div>
        <span className="icon-button topbar-icon" title={t("Help centre")}><CircleHelp size={18} /></span>
        <span className="icon-button topbar-icon notification-button" title={t("Notification status")}><Bell size={18} /><i /></span>
        <label className="language-switch" aria-label={t("Choose language")}><Languages size={16} /><select value={lang} onChange={(event) => setLang(event.target.value)} title={t("Choose language")}>{languages.map((item) => <option key={item.code} value={item.code}>{item.flag} {item.native}</option>)}</select></label><div className="topbar-avatar">N</div>
      </div>
    </header>
  )
}

function MetricCard({ icon: Icon, label, value, note, tone = 'mint' }) {
  return (
    <div className="metric-card">
      <div className={`metric-icon metric-${tone}`}><Icon size={19} strokeWidth={1.8} /></div>
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      <div className="metric-note">{note}</div>
    </div>
  )
}

function EvidenceMini({ icon: Icon, title, detail, state = 'pending' }) {
  const { t } = useLanguage()
  return (
    <div className="evidence-mini">
      <div className="evidence-mini-icon"><Icon size={16} /></div>
      <div className="evidence-mini-copy"><strong>{title}</strong><span>{detail}</span></div>
      <span className={`evidence-state evidence-${state}`}>{state === 'recorded' ? t('RECORDED') : state === 'review' ? t('REVIEW') : t('PENDING')}</span>
    </div>
  )
}

function AnalysisResults({ result }) {
  const { t } = useLanguage()
  const [dialog, setDialog] = useState(null)
  const dialogRef = useRef(null)
  const lastFocusedRef = useRef(null)

  useEffect(() => {
    if (!dialog) return undefined
    lastFocusedRef.current = document.activeElement
    const dialogNode = dialogRef.current
    const focusable = () => dialogNode?.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) || []
    const first = focusable()[0]
    first?.focus()

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setDialog(null)
        return
      }
      if (event.key === 'Tab') {
        const items = Array.from(focusable())
        if (!items.length) return
        const firstItem = items[0]
        const lastItem = items[items.length - 1]
        if (event.shiftKey && document.activeElement === firstItem) {
          event.preventDefault()
          lastItem.focus()
        } else if (!event.shiftKey && document.activeElement === lastItem) {
          event.preventDefault()
          firstItem.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      lastFocusedRef.current?.focus?.()
    }
  }, [dialog])

  if (!result) return null

  const assessment = result.potability_assessment || {}
  const waterUses = result.water_use_assessment?.uses || []
  const extraction = result.extraction || null
  const extractionRecords = extraction?.parameter_records || []
  const assessmentClass = assessment.status === 'POTENTIAL_CONCERN'
    ? 'potability-warning'
    : assessment.status === 'CONDITIONAL_REVIEW'
      ? 'potability-conditional'
      : 'potability-unverified'

  function statusLabel(status) {
    const labels = {
      NOT_RECOMMENDED_BASED_ON_DETECTED_CONCERN: 'Not recommended based on detected concern',
      CONDITIONAL_FURTHER_CHECKS_REQUIRED: 'Conditional — further checks required',
      NOT_ASSESSED_INSUFFICIENT_EVIDENCE: 'Not assessed — insufficient evidence',
    }
    return t(labels[status] || status || 'Not assessed')
  }

  const selectedParameterRecord = dialog?.type === 'parameter'
    ? extractionRecords.find((item) => item.parameter === dialog.item.parameter)
    : null

  return (
    <section className="result-section" id="results">
      <div className="section-heading result-heading">
        <div>
          <div className="eyebrow">{t("ANALYSIS OUTPUT")}</div>
          <h2>{t("Your report, understood.")}</h2>
          <p>{t("Each reading is compared individually. This is not a water-safety certificate.")}</p>
        </div>
        <div className="result-heading-actions">
          <button type="button" className="outline-button" onClick={() => {
            const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' })
            const url = URL.createObjectURL(blob)
            const anchor = document.createElement('a')
            anchor.href = url
            anchor.download = `neerlens-report-${result.report_id?.slice(0, 8) || 'analysis'}.json`
            anchor.click()
            URL.revokeObjectURL(url)
          }}>{t("Download JSON")}</button>
          <button type="button" className="outline-button" onClick={() => window.print()}>{t("Print / Save PDF")}</button>
          <span className={`origin-tag ${result.data_origin === 'demo' ? 'origin-demo' : ''}`}>
            {result.data_origin === 'demo' ? t('SIMULATED DEMO') : t('USER-ENTERED DATA')}
          </span>
        </div>
      </div>

      <div className={`potability-banner ${assessmentClass}`}>
        <div className="potability-banner-icon"><ShieldCheck size={22} /></div>
        <div className="potability-banner-copy">
          <div className="eyebrow">{t("DRINKING-WATER SUITABILITY SCREEN")}</div>
          <h3>{t(assessment.title || "Not confirmed safe to drink")}</h3>
          <p>{t(assessment.message || "This limited report cannot establish potability. Use a competent laboratory and follow official local advice.")}</p>
          <div className="assessment-meta">
            <span>{assessment.configured_comparisons ?? result.comparisons.length} {t("configured comparisons")}</span>
            <span>{assessment.total_parameters ?? result.comparisons.length} {t("reported parameters")}</span>
            <span>{(assessment.missing_tests || []).length} {t("evidence gaps to review")}</span>
          </div>
          <small>{t("NeerLens does not certify water as drinkable. This screen is not a substitute for complete chemical and microbiological testing.")}</small>
        </div>
      </div>

      <WaterResultVisual result={result} t={t} />

      <section className="use-assessment-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">{t("USE-SPECIFIC REVIEW")}</div>
            <h2>{t("What can this water be used for?")}</h2>
            <p>{t("Each use needs its own verified criteria. An unassessed use is not a safe-use recommendation.")}</p>
          </div>
        </div>
        <div className="water-use-grid">
          {waterUses.map((use) => (
            <button
              type="button"
              key={use.key}
              className="water-use-card"
              onClick={() => setDialog({ type: 'use', item: use })}
            >
              <span className="water-use-label">{t(use.label)}</span>
              <strong>{statusLabel(use.status)}</strong>
              <span>{t("View reasons and missing evidence")} <ArrowUpRight size={13} /></span>
            </button>
          ))}
        </div>
        {result.water_use_assessment?.notice && (
          <p className="water-use-notice">{t(result.water_use_assessment.notice)}</p>
        )}
      </section>

      <div className="parameter-register-heading">
        <div>
          <div className="eyebrow">{t("DETECTED PARAMETER REGISTER")}</div>
          <h2>{t("All reported readings")}</h2>
          <p>{t("Open any parameter to review its reference, explanation and PDF source context.")}</p>
        </div>
        <span className="history-count">{result.comparisons.length} {t("PARAMETERS")}</span>
      </div>
      <div className="result-grid">
        {result.comparisons.map((item) => (
          <button
            type="button"
            className="result-card result-card-button"
            key={item.parameter}
            onClick={() => setDialog({ type: 'parameter', item })}
          >
            <div className="result-card-top"><span>{t(item.label)}</span><StatusPill status={item.status} /></div>
            <div className="result-reading">{item.value}<small>{item.unit}</small></div>
            <div className="reference-line"><span>{t("REFERENCE")}</span><strong>{t(item.reference)}</strong></div>
            <p>{t(item.message)}</p>
            <span className="parameter-detail-link">{t("View parameter details")} <ArrowUpRight size={13} /></span>
          </button>
        ))}
      </div>

      {extraction && (
        <section className="extraction-results-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">{t("DOCUMENT PROVENANCE")}</div>
              <h2>{t("PDF extraction review")}</h2>
              <p>{extraction.page_count || 0} {t("pages")} · {extraction.extracted_characters || 0} {t("characters extracted")}</p>
            </div>
            <span className="history-count">{extractionRecords.length} {t("DETECTED")}</span>
          </div>
          {extraction.warnings?.length > 0 && (
            <div className="extraction-warning-list">
              <strong><Info size={15} /> {t("Review warnings")}</strong>
              <ul>{extraction.warnings.map((warning, index) => <li key={index}>{t(warning)}</li>)}</ul>
            </div>
          )}
          {extraction.document_metadata && Object.keys(extraction.document_metadata).length > 0 && (
            <div className="document-metadata-grid">
              {Object.entries(extraction.document_metadata).map(([key, value]) => (
                <div className="document-metadata-item" key={key}>
                  <span>{t(key.replaceAll('_', ' '))}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          )}
          {extractionRecords.length > 0 && (
            <div className="extraction-table-wrap">
              <table className="extraction-table">
                <thead><tr><th>{t("Parameter")}</th><th>{t("Value")}</th><th>{t("Unit")}</th><th>{t("Source page")}</th><th>{t("Review status")}</th></tr></thead>
                <tbody>
                  {extractionRecords.map((item) => (
                    <tr key={item.parameter}>
                      <td>{t(item.parameter)}</td>
                      <td>{item.conflicting_values ? t("Conflicting values") : item.value ?? '—'}</td>
                      <td>{item.unit_detected || t("Unit missing")}</td>
                      <td>{(item.page_numbers || [item.page_number]).filter(Boolean).join(', ') || '—'}</td>
                      <td>{t(item.review_status || "Review required")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {extraction.pages?.length > 0 && (
            <details className="extraction-text-details">
              <summary>{t("View extracted page text and context")}</summary>
              {extraction.pages.map((page) => (
                <div className="extraction-page-preview" key={page.page_number}>
                  <strong>{t("Page")} {page.page_number} · {t(page.extraction_method)}</strong>
                  <pre>{page.text_excerpt || t("No selectable text found on this page.")}</pre>
                </div>
              ))}
            </details>
          )}
        </section>
      )}

      <div className="report-integrity-card">
        <div className="integrity-icon"><Fingerprint size={21} /></div>
        <div className="integrity-copy">
          <strong>{t("Report fingerprint generated")}</strong>
          <span>{t("SHA-256 · Use this fingerprint to identify this saved record.")}</span>
          <code>{result.fingerprint_sha256}</code>
        </div>
        <button className="copy-button" onClick={() => navigator.clipboard?.writeText(result.fingerprint_sha256)}>
          <ClipboardCheck size={15} /> {t("Copy")}
        </button>
      </div>
      {result.evidence?.caveats?.length > 0 && (
        <div className="caveat-card">
          <div className="caveat-title"><Info size={17} /> {t("Evidence limitations to review")}</div>
          <ul>{result.evidence.caveats.map((item, index) => <li key={index}>{t(item)}</li>)}</ul>
        </div>
      )}
      {assessment.missing_tests?.length > 0 && (
        <div className="caveat-card">
          <div className="caveat-title"><Info size={17} /> {t("Additional evidence required")}</div>
          <ul>{assessment.missing_tests.map((item, index) => <li key={index}>{t(item)}</li>)}</ul>
        </div>
      )}
      <div className="result-disclaimer"><ShieldCheck size={17} /><span>{t(result.notice)}</span></div>

      {dialog && (
        <div
          className="detail-dialog-backdrop"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setDialog(null) }}
        >
          <section ref={dialogRef} className="detail-dialog" role="dialog" aria-modal="true" aria-labelledby="detail-dialog-title">
            <div className="detail-dialog-header">
              <div>
                <div className="eyebrow">{dialog.type === 'parameter' ? t("PARAMETER DETAIL") : t("WATER USE DETAIL")}</div>
                <h3 id="detail-dialog-title">{dialog.type === 'parameter' ? t(dialog.item.label) : t(dialog.item.label)}</h3>
              </div>
              <button type="button" className="icon-button" onClick={() => setDialog(null)} aria-label={t("Close details")}><X size={19} /></button>
            </div>
            {dialog.type === 'parameter' ? (
              <div className="detail-dialog-body">
                <div className="dialog-reading">{dialog.item.value} <span>{dialog.item.unit}</span></div>
                <StatusPill status={dialog.item.status} />
                <p>{t(dialog.item.message)}</p>
                <div className="reference-line"><span>{t("REFERENCE")}</span><strong>{t(dialog.item.reference)}</strong></div>
                {dialog.item.explanation && <p>{t(dialog.item.explanation)}</p>}
                {selectedParameterRecord && (
                  <div className="dialog-source-context">
                    <strong>{t("Original PDF context")}</strong>
                    <p>{t("Pages")}: {(selectedParameterRecord.page_numbers || [selectedParameterRecord.page_number]).filter(Boolean).join(', ') || '—'}</p>
                    {(selectedParameterRecord.occurrences || []).slice(0, 5).map((occurrence, index) => (
                      <blockquote key={index}>
                        <small>{t("Page")} {occurrence.page_number} · {occurrence.extraction_method}</small>
                        <p>{occurrence.source_context}</p>
                      </blockquote>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="detail-dialog-body">
                <strong>{statusLabel(dialog.item.status)}</strong>
                <p>{t(dialog.item.reason)}</p>
                <h4>{t("Missing evidence / criteria")}</h4>
                <ul>{(dialog.item.missing_evidence || []).map((item, index) => <li key={index}>{t(item)}</li>)}</ul>
              </div>
            )}
            <div className="detail-dialog-footer">
              <button type="button" className="primary-button" onClick={() => setDialog(null)}>{t("Close")}</button>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}

function HomeWaterCheck() {
  const { t, lang, languages } = useLanguage()
  const [source, setSource] = useState('tap')
  const [appearance, setAppearance] = useState('clear')
  const [odour, setOdour] = useState('none')
  const [flags, setFlags] = useState({
    flooding: false,
    sewage: false,
    pipeDamage: false,
    openStorage: false,
    unprotectedWell: false,
    suddenChange: false,
  })
  const [screening, setScreening] = useState(null)
  const language = lang
  const selectedLanguageName = languages.find((item) => item.code === lang)?.native || 'English'
  const [aiExplanation, setAiExplanation] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [aiError, setAiError] = useState('')

  function toggleFlag(key) {
    setFlags((current) => ({ ...current, [key]: !current[key] }))
    setScreening(null)
    setAiExplanation('')
  }

  function runHomeCheck(event) {
    event.preventDefault()
    const severe = odour === 'sewage' || odour === 'chemical' || flags.flooding || flags.sewage
    const caution = appearance !== 'clear' || flags.pipeDamage || flags.openStorage || flags.unprotectedWell || flags.suddenChange
    let next
    if (severe) {
      next = {
        level: 'urgent',
        title: t('Pause use for drinking and food preparation'),
        summary: t('Your answers include a serious warning sign. This checklist cannot identify the contaminant, but the source needs prompt attention.'),
        actions: [
          t('Use a known-safe alternative source for drinking, cooking, ice and brushing teeth until the water supplier, local authority or competent laboratory advises you.'),
          t('Contact your water supplier / local authority and arrange prompt laboratory testing of a correctly collected sample.'),
          t('If fuel, solvent or chemical contamination is suspected, do not boil the water. Boiling does not remove chemicals or metals.'),
        ],
      }
    } else if (caution) {
      next = {
        level: 'caution',
        title: t('A warning sign needs investigation'),
        summary: t('You reported a visible change, source-protection issue or supply concern. These observations do not tell us which contaminant may be present.'),
        actions: [
          t('If the change is sudden or unexplained, use a known-safe alternative for drinking and cooking while you contact the supplier or arrange testing.'),
          t('Check the storage tank, tap, pipework and source protection; do not try to fix a suspected sewage or chemical issue by simply boiling the water.'),
          t('Request laboratory testing appropriate to the source and local risks. A field-test kit is only an initial screening tool.'),
        ],
      }
    } else {
      next = {
        level: 'unverified',
        title: t('No obvious warning reported — safety is still unverified'),
        summary: t('Your answers did not identify an obvious visual or smell warning. Clear-looking, neutral-smelling water can still contain germs or harmful chemicals.'),
        actions: [
          t('Do not use appearance or smell as proof that water is drinkable. Never taste water to test whether it is safe.'),
          t('For a drinking-water decision, use recent testing from a competent water-testing laboratory or follow official local water-supply advice.'),
          t('If your area has a boil-water or do-not-use advisory, follow that advisory even when the water looks normal.'),
        ],
      }
    }
    next.context = { source, appearance, odour, flags }
    setScreening(next)
    setAiExplanation('')
    setAiError('')
  }

  async function requestAiExplanation() {
    if (!screening) return
    setAiLoading(true)
    setAiError('')
    setAiExplanation('')
    try {
      const response = await explainHomeCheck({
        language,
        source,
        appearance,
        odour,
        flags,
        outcome: screening.level,
        outcome_title: screening.title,
        actions: screening.actions,
      })
      if (!response.available) {
        setAiError(response.message || t('AI explanation is not configured yet. Add a Gemini API key to the backend .env file.'))
      } else {
        setAiExplanation(response.explanation || 'No explanation was returned.')
      }
    } catch (error) {
      setAiError(error.message || 'Could not get an AI explanation. Check the backend connection.')
    } finally {
      setAiLoading(false)
    }
  }

  return (
    <section className="home-check-section" id="homecheck">
      <div className="section-heading home-check-heading">
        <div>
          <div className="eyebrow">{t("COMMUNITY TOOL · NO EQUIPMENT REQUIRED")}</div>
          <h2>{t("Do a quick home water observation")}</h2>
          <p>{t("A guided visual, odour and source-condition checklist — not a drinking-water test.")}</p>
        </div>
        <span className="home-check-tag"><Waves size={14} /> {t("FIRST-LOOK SCREENING")}</span>
      </div>

      <div className="home-check-alert">
        <ShieldCheck size={19} />
        <div><strong>{t("Important: this cannot confirm that water is safe to drink.")}</strong><span>{t("Germs, arsenic, fluoride, nitrate and many chemicals may be present even when water looks and smells normal. Never taste unknown water to test it.")}</span></div>
      </div>

      <div className="home-check-layout">
        <form className="panel home-check-form" onSubmit={runHomeCheck}>
          <div className="home-check-step-title"><span>01</span><div><strong>{t("Where does your water come from?")}</strong><small>{t("Select the source you want to check.")}</small></div></div>
          <div className="home-check-options home-check-options-four">
            {[
              ['tap', 'Household tap'], ['borewell', 'Borewell'], ['open_well', 'Open well'], ['tanker', 'Tanker / other'],
            ].map(([value, label]) => <label className={`home-choice ${source === value ? 'home-choice-selected' : ''}`} key={value}><input type="radio" name="home-source" value={value} checked={source === value} onChange={() => { setSource(value); setScreening(null) }} /><span>{t(label)}</span></label>)}
          </div>

          <div className="home-check-step-title"><span>02</span><div><strong>{t("What can you observe?")}</strong><small>{t("Do not taste the water. Look only from a clean, transparent glass if safe to collect.")}</small></div></div>
          <label className="field-label">{t("Appearance")}
            <select value={appearance} onChange={(event) => { setAppearance(event.target.value); setScreening(null) }}>
              <option value="clear">{t("Looks clear; no visible particles")}</option>
              <option value="cloudy">{t("Cloudy or unusually turbid")}</option>
              <option value="colour">{t("Unusual colour / staining")}</option>
              <option value="particles">{t("Visible particles, film or sediment")}</option>
            </select>
          </label>
          <label className="field-label">{t("Smell (do not bring the sample close to your face)")}
            <select value={odour} onChange={(event) => { setOdour(event.target.value); setScreening(null) }}>
              <option value="none">{t("No unusual smell noticed")}</option>
              <option value="chlorine">{t("Chlorine-like smell")}</option>
              <option value="sewage">{t("Sewage / rotten / drain-like smell")}</option>
              <option value="chemical">{t("Fuel / solvent / chemical smell")}</option>
            </select>
          </label>

          <div className="home-check-step-title"><span>03</span><div><strong>{t("Any source or storage concerns?")}</strong><small>{t("Select every condition that applies.")}</small></div></div>
          <div className="home-flag-list">
            {[
              ['flooding', 'Floodwater recently reached the source, well or storage area'],
              ['sewage', 'Sewage / septic overflow or drainage is near the source'],
              ['pipeDamage', 'Pipe leak, break or repair has recently occurred'],
              ['openStorage', 'Household storage tank/container is open, dirty or uncovered'],
              ['unprotectedWell', 'Well is uncovered or accessible to animals / runoff'],
              ['suddenChange', 'Water changed suddenly after rain, supply interruption or maintenance'],
            ].map(([key, label]) => <label className="home-flag" key={key}><input type="checkbox" checked={flags[key]} onChange={() => toggleFlag(key)} /><span className="home-flag-box"><Check size={12} /></span><span>{t(label)}</span></label>)}
          </div>

          <div className="home-check-actions">
            <button className="primary-button" type="submit"><ShieldCheck size={17} /> {t("Review observations")} <ArrowRight size={16} /></button>
            <button className="text-button" type="button" onClick={() => { setSource('tap'); setAppearance('clear'); setOdour('none'); setFlags({ flooding: false, sewage: false, pipeDamage: false, openStorage: false, unprotectedWell: false, suddenChange: false }); setScreening(null); setAiExplanation(''); setAiError('') }}>{t("Reset checklist")}</button>
          </div>
        </form>

        <aside className="home-check-side">
          <div className="home-check-side-card">
            <div className="home-check-side-icon"><Info size={20} /></div>
            <div className="eyebrow">{t("WHAT THIS CAN / CANNOT DO")}</div>
            <h3>{t("Spot obvious warning signs, not hidden contaminants.")}</h3>
            <p>{t("This no-kit guide can help you decide when to pause and seek advice. It cannot measure bacteria, dissolved chemicals, metals or salts.")}</p>
            <div className="home-check-boundary"><strong>{t("Can help notice")}</strong><span>{t("Cloudiness, colour changes, unusual odours, flooding, damaged pipes and unsafe storage.")}</span></div>
            <div className="home-check-boundary"><strong>{t("Cannot detect reliably")}</strong><span>{t("E. coli and other microbes, arsenic, fluoride, nitrate, pesticides, lead and many dissolved contaminants.")}</span></div>
          </div>
          <div className="home-check-side-card home-check-lab-card">
            <div className="home-check-side-icon"><FlaskConical size={20} /></div>
            <div className="eyebrow">{t("WHEN A REAL TEST IS NEEDED")}</div>
            <h3>{t("Use a field-test kit or a water-testing laboratory.")}</h3>
            <p>{t("Jal Jeevan Mission describes field-test kits as initial screening; adverse results need confirmation by a laboratory.")}</p>
            <a href="https://ejalshakti.gov.in/WQMIS/" target="_blank" rel="noreferrer">{t("Find water testing information / labs")} <ArrowUpRight size={14} /></a>
          </div>
        </aside>
      </div>

      {screening && (
        <section className={`home-check-result home-result-${screening.level}`} aria-live="polite">
          <div className="home-result-top"><div className="home-result-icon">{screening.level === 'urgent' ? <CircleAlert size={22} /> : screening.level === 'caution' ? <Info size={22} /> : <ShieldCheck size={22} />}</div><div><div className="eyebrow">{t("OBSERVATION SUMMARY · NOT A LAB RESULT")}</div><h3>{screening.title}</h3><p>{screening.summary}</p></div></div>
          <div className="home-result-body">
            <strong>{t("Recommended next steps")}</strong>
            <ol>{screening.actions.map((action, index) => <li key={index}>{action}</li>)}</ol>
            {odour === 'chlorine' && <div className="home-chlorine-note"><Info size={15} /> {t("A chlorine-like smell alone cannot confirm whether the water is safe or unsafe. Do not estimate disinfectant levels by smell.")}</div>}
          </div>
          <div className="home-ai-row">
            <div className="ai-language-indicator"><span>{t("Explain in")}</span><strong>{selectedLanguageName}</strong></div>
            <button type="button" className="outline-button" onClick={requestAiExplanation} disabled={aiLoading}>{aiLoading ? <LoaderCircle size={15} className="spin" /> : <Sparkles size={15} />}{aiLoading ? t("Preparing explanation…") : t("Explain with Gemini AI")}</button>
          </div>
          {aiError && <div className="home-ai-message"><Info size={15} />{aiError}</div>}
          {aiExplanation && <div className="home-ai-explanation"><div><Sparkles size={15} /> {t("AI explanation")}</div><p>{aiExplanation}</p><small>{t("AI-generated explanation only. It does not test water or determine drinkability.")}</small></div>}
          <div className="home-result-disclaimer"><ShieldCheck size={16} /> {t("No-kit observations cannot establish potability. For health decisions, rely on competent laboratory testing and official local advisories.")}</div>
        </section>
      )}
    </section>
  )
}

export default function App() {
  const { t } = useLanguage()
  const [activeNav, setActiveNav] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [health, setHealth] = useState(null)
  const [readings, setReadings] = useState(emptyReadings)
  const [metadata, setMetadata] = useState({ location: '', sample_date: '', source_type: '', laboratory: '', source_reference: '' })
  const [confirmed, setConfirmed] = useState(false)
  const [origin, setOrigin] = useState('user')
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [historySearch, setHistorySearch] = useState('')
  const [pendingDelete, setPendingDelete] = useState(null)
  const [deletingReport, setDeletingReport] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const [loading, setLoading] = useState(false)
  const [extracting, setExtracting] = useState(false)
  const [error, setError] = useState('')
  const [uploadMessage, setUploadMessage] = useState('')
  const [extractionData, setExtractionData] = useState(null)
  const [fileName, setFileName] = useState('')
  const fileInput = useRef(null)

  useEffect(() => {
    getHealth().then(setHealth).catch(() => setHealth({ status: 'offline', storage: 'unknown' }))
    listReports(50).then((data) => setHistory(Array.isArray(data.reports) ? data.reports : [])).catch(() => setHistory([]))
  }, [])

  useEffect(() => {
    if (!pendingDelete) return undefined
    function onKeyDown(event) {
      if (event.key === 'Escape' && !deletingReport) setPendingDelete(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pendingDelete, deletingReport])

  const filledCount = useMemo(() => Object.values(readings).filter((value) => value !== '').length, [readings])
  const evidenceCount = useMemo(() => [metadata.sample_date, metadata.location, metadata.source_type, metadata.laboratory, metadata.source_reference, confirmed].filter(Boolean).length, [metadata, confirmed])
  const filteredHistory = useMemo(() => {
    const query = historySearch.trim().toLowerCase()
    if (!query) return history
    return history.filter((item) => [item.report_id, item.metadata?.location, item.metadata?.source_type, item.data_origin]
      .some((value) => String(value || '').toLowerCase().includes(query)))
  }, [history, historySearch])

  function navigate(id) {
    setActiveNav(id)
    const target = id === 'overview' ? 'overview' : id === 'analysis' ? 'analysis' : id === 'evidence' ? 'evidence' : id === 'homecheck' ? 'homecheck' : 'history'
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function updateReading(key, value) {
    setReadings((current) => ({ ...current, [key]: value }))
    setOrigin('user')
    setConfirmed(false)
    setResult(null)
  }

  function updateMetadata(key, value) {
    setMetadata((current) => ({ ...current, [key]: value }))
    setOrigin('user')
    setConfirmed(false)
    setResult(null)
  }

  function loadDemo() {
    setReadings(demoReadings)
    setMetadata({ location: 'Ahmedabad · simulated sample', sample_date: '2026-11-20', source_type: 'groundwater', laboratory: 'Demo laboratory (not real)', source_reference: 'NEERLENS-DEMO-001' })
    setConfirmed(true)
    setOrigin('demo')
    setFileName('')
    setExtractionData(null)
    setUploadMessage(t('Simulated readings loaded. No document is attached; this is not a real laboratory report or government sample.'))
    setError('')
    setResult(null)
  }

  async function handleFile(file) {
    if (!file) return
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError(t('Please upload a PDF file. For images or scanned PDFs, use manual entry in this starter.'))
      return
    }
    setExtracting(true)
    setError('')
    setUploadMessage(t('Reading PDF text…'))
    setExtractionData(null)
    setFileName(file.name)
    setResult(null)
    try {
      const data = await extractPdf(file)
      setExtractionData(data)
      if (data.candidates) {
        // A newly uploaded report replaces prior extracted/manual readings so values
        // from an older report cannot silently carry into this analysis.
        setReadings({ ...emptyReadings, ...Object.fromEntries(Object.entries(data.candidates).map(([key, value]) => [key, String(value)])) })
        setOrigin('user')
        setConfirmed(false)
      }
      setUploadMessage(data.message)
      if (!data.text_found) setError(data.message)
    } catch (err) {
      setError(err.message || t('Could not read this PDF. Try manual entry instead.'))
      setUploadMessage(t('PDF extraction could not be completed.'))
    } finally {
      setExtracting(false)
    }
  }

  async function runAnalysis(event) {
    event.preventDefault()
    setError('')
    const numericReadings = Object.fromEntries(Object.entries(readings).filter(([, value]) => value !== '').map(([key, value]) => [key, Number(value)]))
    if (Object.keys(numericReadings).length === 0) {
      setError(t('No values are selected yet. Use the first-listed-values button in the PDF review section or choose a value in a row.'))
      return
    }
    if (extractionData && !confirmed) {
      setError(t('Please review the selected PDF readings and tick the confirmation checkbox before analysis.'))
      return
    }
    if (Object.values(numericReadings).some((value) => !Number.isFinite(value) || value < 0)) {
      setError(t('Check the entered values. Readings must be valid non-negative numbers.'))
      return
    }
    setLoading(true)
    try {
      const data = await analyzeReport({ ...metadata, readings: numericReadings, user_confirmed: confirmed, data_origin: origin, extraction: extractionData })
      setResult(data)
      setHistory((items) => [data, ...items].slice(0, 50))
      setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    } catch (err) {
      setError(`${err.message}. ${t('Check that the FastAPI backend is running at the configured API URL.')}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <Sidebar active={activeNav} onNavigate={navigate} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main-area">
        <Header onMenu={() => setMenuOpen(true)} activeNav={activeNav} />
        <div className="page-content" id="overview">
          <div className="welcome-row">
            <div>
              <div className="eyebrow welcome-eyebrow"><span className="eyebrow-line" /> {t("WATER EVIDENCE INTELLIGENCE")}</div>
              <h1>{t("Clarity starts")} <span>{t("with evidence.")}</span></h1>
              <p className="welcome-subtitle">{t("Understand water-testing reports. See what is known, what is missing, and what to verify next.")}</p>
            </div>
            <div className="welcome-actions"><span className="sdg-chip"><Droplet size={14} /> {t("SDG 6 · CLEAN WATER")}</span><button className="outline-button" onClick={() => navigate('analysis')}><FileSearch size={16} /> {t("New analysis")} <ArrowUpRight size={14} /></button></div>
          </div>

          <div className="metrics-grid">
            <MetricCard icon={FileCheck2} label={t('Reports analysed')} value={history.length} note={t("Recent workspace records")} tone="mint" />
            <MetricCard icon={FlaskConical} label={t("Report parameters")} value="08" note={t("4 configured comparisons · 4 display-only")} tone="blue" />
            <MetricCard icon={ShieldCheck} label={t("Evidence dimensions")} value="06" note={t("Descriptive checks, not a score")} tone="purple" />
            <MetricCard icon={Database} label={t("Storage mode")} value={health?.storage === 'mongodb' ? t('Cloud DB') : health?.storage === 'memory' ? t('Local memory') : t('Checking')} note={health?.status === 'ok' ? t('API connected') : t('API connection pending')} tone="amber" />
          </div>

          <div className="content-grid" id="analysis">
            <section className="panel analysis-panel">
              <div className="panel-heading">
                <div><div className="eyebrow">{t("START HERE · 01")}</div><h2>{t("Analyse a water report")}</h2><p>{t("Upload a text-based PDF or enter readings manually.")}</p></div>
                <div className="panel-heading-icon"><Microscope size={20} /></div>
              </div>

              <div className="upload-zone" onDragOver={(event) => event.preventDefault()} onDrop={(event) => { event.preventDefault(); handleFile(event.dataTransfer.files?.[0]) }}>
                <input ref={fileInput} type="file" accept="application/pdf,.pdf" hidden onChange={(event) => { const file = event.target.files?.[0]; handleFile(file); event.target.value = '' }} />
                <div className="upload-symbol"><CloudUpload size={24} /></div>
                <div className="upload-title">{t("Drop your lab report here")}</div>
                <div className="upload-description">{t("PDF document · up to 8 MB · text-based PDFs in this starter")}</div>
                <button type="button" className="upload-button" onClick={() => fileInput.current?.click()} disabled={extracting}>{extracting ? <LoaderCircle className="spin" size={16} /> : <ArrowDownToLine size={16} />} {extracting ? t('Reading document…') : t('Choose PDF')}</button>
                {fileName && <div className="file-chip"><FileText size={14} /><span>{fileName}</span><button aria-label={t("Clear selected file")} onClick={() => { setFileName(''); setUploadMessage(''); setExtractionData(null) }}><X size={13} /></button></div>}
                {uploadMessage && <div className="upload-feedback"><Info size={14} />{uploadMessage}</div>}
              </div>

              {extractionData && (
                <section className="upload-extraction-review">
                  <div className="upload-extraction-heading">
                    <div>
                      <div className="eyebrow">{t("DOCUMENT INTELLIGENCE")}</div>
                      <strong>{t("Detected report values")}</strong>
                      <span>{extractionData.page_count || 0} {t("pages")} · {extractionData.extracted_characters || 0} {t("characters extracted")}</span>
                    </div>
                    <span className="history-count">{(extractionData.parameter_records || []).length} {t("DETECTED")}</span>
                  </div>
                  <div className="upload-extraction-actions">
                    <div>
                      <strong>{Object.keys(readings).filter((key) => readings[key] !== '' && (extractionData.parameter_records || []).some((record) => record.parameter === key)).length} / {(extractionData.parameter_records || []).length} {t("values selected")}</strong>
                      <span>{t("The PDF repeats results in its appendix. You can load the first listed value for each parameter, then review it against the original PDF.")}</span>
                    </div>
                    <button
                      type="button"
                      className="outline-button"
                      onClick={() => {
                        const nextReadings = { ...emptyReadings }
                        for (const record of extractionData.parameter_records || []) {
                          const first = record.occurrences?.[0]
                          if (first && record.unit_compatible === true) {
                            nextReadings[record.parameter] = String(first.value)
                          }
                        }
                        setReadings(nextReadings)
                        setOrigin('user')
                        setConfirmed(false)
                        setResult(null)
                        setError('')
                      }}
                    >
                      {t("Use first listed values")}
                    </button>
                  </div>
                  {(extractionData.warnings || []).length > 0 && (
                    <div className="upload-extraction-warnings">
                      <strong><Info size={14} /> {t("Manual review required")}</strong>
                      <ul>{extractionData.warnings.map((warning, index) => <li key={index}>{t(warning)}</li>)}</ul>
                    </div>
                  )}
                  {(extractionData.parameter_records || []).length > 0 && (
                    <div className="extraction-table-wrap">
                      <table className="extraction-table">
                        <thead><tr><th>{t("Parameter")}</th><th>{t("Detected value")}</th><th>{t("Unit")}</th><th>{t("PDF page")}</th></tr></thead>
                        <tbody>
                          {extractionData.parameter_records.map((record) => (
                            <tr key={record.parameter}>
                              <td>{t(record.parameter)}</td>
                              <td>
                                {record.conflicting_values ? (
                                  <select
                                    value={readings[record.parameter] ?? ''}
                                    aria-label={`${t("Choose verified value for")} ${record.parameter}`}
                                    onChange={(event) => {
                                      if (event.target.value !== '') updateReading(record.parameter, event.target.value)
                                    }}
                                  >
                                    <option value="">{t("Choose a value from the report…")}</option>
                                    {(record.occurrences || []).map((occurrence, index) => (
                                      <option key={`${record.parameter}-${index}`} value={String(occurrence.value)}>
                                        {occurrence.value} {occurrence.unit_detected || ''} · {t("Page")} {occurrence.page_number}
                                      </option>
                                    ))}
                                  </select>
                                ) : record.value !== null && record.value !== undefined ? (
                                  <strong>{record.value}</strong>
                                ) : '—'}
                              </td>
                              <td>{record.unit_detected || t("Unit missing")}</td>
                              <td>{(record.page_numbers || [record.page_number]).filter(Boolean).join(', ') || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {extractionData.text_preview && (
                    <details className="extraction-text-details">
                      <summary>{t("Preview extracted document text")}</summary>
                      <pre>{extractionData.text_preview}</pre>
                    </details>
                  )}
                </section>
              )}

              <div className="or-divider"><span>{t("OR ENTER READINGS MANUALLY")}</span></div>
              <form onSubmit={runAnalysis}>
                <div className="field-section-title"><span>01</span><strong>{t("Sample information")}</strong><small>{t("Tell us where the sample came from")}</small></div>
                <div className="form-grid">
                  <label className="field-label">{t("Sample location")}<input value={metadata.location} onChange={(event) => updateMetadata('location', event.target.value)} placeholder={t("e.g. Ahmedabad, Gujarat")} /></label>
                  <label className="field-label">{t("Sample date")}<input type="date" value={metadata.sample_date} onChange={(event) => updateMetadata('sample_date', event.target.value)} /></label>
                  <label className="field-label">{t("Water source")}<select value={metadata.source_type} onChange={(event) => updateMetadata('source_type', event.target.value)}><option value="">{t("Select source")}</option><option value="tap">{t("Household tap")}</option><option value="groundwater">{t("Groundwater")}</option><option value="borewell">{t("Borewell")}</option><option value="well">{t("Open well")}</option><option value="surface water">{t("Surface water")}</option><option value="other">{t("Other / unknown")}</option></select></label>
                  <label className="field-label">{t("Laboratory / provider")}<input value={metadata.laboratory} onChange={(event) => updateMetadata('laboratory', event.target.value)} placeholder={t("Testing laboratory name")} /></label>
                </div>
                <label className="field-label source-reference-field">{t("Report reference / source link")} <input value={metadata.source_reference} onChange={(event) => updateMetadata('source_reference', event.target.value)} placeholder={t("Optional report ID or public source URL")} /></label>

                <div className="field-section-title readings-title"><span>02</span><strong>{t("Water parameters")}</strong><small>{t("Enter the reported value and unit")}</small></div>
                <div className="readings-grid">
                  {parameterMeta.map((parameter) => (
                    <label className="reading-field" key={parameter.key}>
                      <span className="reading-name">{parameter.label}<small>{t(parameter.unit)}</small></span>
                      <input type="number" min="0" max="1000000" step="any" value={readings[parameter.key]} onChange={(event) => updateReading(parameter.key, event.target.value)} placeholder="—" />
                      <span className="reading-hint">{t(parameter.hint)}</span>
                    </label>
                  ))}
                </div>

                <label className="confirmation-check"><input type="checkbox" checked={confirmed} onChange={(event) => { setConfirmed(event.target.checked); if (origin === 'demo') setOrigin('user'); setResult(null) }} /><span className="custom-check"><Check size={12} /></span><span>{t("I have reviewed the entered values and units against the original report.")}</span></label>
                {error && <div className="error-banner"><CircleAlert size={16} />{error}</div>}
                <div className="form-actions"><button className="primary-button" type="submit" disabled={loading || extracting}>{loading ? <LoaderCircle size={17} className="spin" /> : <Sparkles size={17} />} {loading ? t('Analysing evidence…') : t('Analyse report')} <ArrowRight size={16} /></button><button className="text-button" type="button" onClick={loadDemo}><RefreshCw size={14} /> {t("Load demo data")}</button></div>
              </form>
              <div className="starter-note"><Info size={15} /><span>{t("Eight report parameters can be displayed. Only pH, TDS, fluoride and nitrate currently have configured comparison rules; the other four are shown for review only.")}</span></div>
            </section>

            <aside className="right-column">
              <section className="evidence-panel" id="evidence">
                <div className="evidence-panel-header"><div><div className="eyebrow">{t("THE NEERLENS DIFFERENCE")}</div><h2>{t("Evidence, not assumptions.")}</h2></div><div className="evidence-shield"><ShieldCheck size={21} /></div></div>
                <p className="evidence-intro">{t("A reading alone is not the full story. We check the context behind every report.")}</p>
                <div className="evidence-list">
                  <EvidenceMini icon={CalendarIcon} title={t("Sample freshness")} detail={metadata.sample_date || t("Sample date not added")} state={metadata.sample_date ? 'recorded' : 'pending'} />
                  <EvidenceMini icon={MapPin} title={t("Location context")} detail={metadata.location || t("Location not added")} state={metadata.location ? 'recorded' : 'pending'} />
                  <EvidenceMini icon={Waves} title={t("Source identity")} detail={metadata.source_type ? t(metadata.source_type) : t("Water source not selected")} state={metadata.source_type ? 'recorded' : 'pending'} />
                  <EvidenceMini icon={FileCheck2} title={t("Original provider")} detail={metadata.laboratory || t("Provider not specified")} state={metadata.laboratory ? 'recorded' : 'pending'} />
                  <EvidenceMini icon={FileText} title={t("Source reference")} detail={metadata.source_reference || t("No source reference added")} state={metadata.source_reference ? 'recorded' : 'pending'} />
                  <EvidenceMini icon={BadgeCheck} title={t("User confirmation")} detail={confirmed ? t("Readings reviewed") : t("Review readings before analysis")} state={confirmed ? 'recorded' : 'review'} />
                </div>
                <div className="evidence-meter"><div className="meter-heading"><span>{t("Evidence fields recorded")}</span><strong>{evidenceCount}/6</strong></div><div className="meter-track"><span style={{ width: `${(evidenceCount / 6) * 100}%` }} /></div><small>{t("This is a metadata checklist, not a water-safety or confidence score.")}</small></div>
              </section>

              <section className="insight-card">
                <div className="insight-orbit orbit-one" /><div className="insight-orbit orbit-two" />
                <div className="insight-top"><span><Sparkles size={14} /> {t("WHY IT MATTERS")}</span><span className="insight-mini-icon"><Droplet size={17} /></span></div>
                <h3>{t("Know what the numbers don't tell you.")}</h3>
                <p>{t("Was the sample recent? Was it tap water or groundwater? Which tests are missing? NeerLens makes those gaps visible.")}</p>
                <div className="insight-footer"><span>{t("Evidence-first intelligence")}</span><ArrowUpRight size={16} /></div>
              </section>

              <section className="quick-guide-card">
                <div className="quick-guide-title"><BookOpen size={17} /><strong>{t("How it works")}</strong></div>
                <div className="guide-step"><span>1</span><div><strong>{t("Read")}</strong><small>{t("Extract or enter report values")}</small></div></div>
                <div className="guide-step"><span>2</span><div><strong>{t("Compare")}</strong><small>{t("Apply transparent reference rules")}</small></div></div>
                <div className="guide-step"><span>3</span><div><strong>{t("Understand")}</strong><small>{t("Review evidence gaps and context")}</small></div></div>
              </section>
            </aside>
          </div>

          <HomeWaterCheck />

          {result && <AnalysisResults result={result} />}

          <section className="history-section" id="history">
            <div className="section-heading history-heading">
              <div>
                <div className="eyebrow">{t("YOUR WORKSPACE")}</div>
                <h2>{t("Recent report activity")}</h2>
                <p>{t("Latest reports available in this workspace.")}</p>
              </div>
              <span className="history-count">{history.length} {t("RECORDS")}</span>
            </div>
            {history.length > 0 && (
              <label className="history-search">
                <FileSearch size={16} />
                <input
                  type="search"
                  value={historySearch}
                  onChange={(event) => setHistorySearch(event.target.value)}
                  placeholder={t("Search report ID, location or source")}
                  aria-label={t("Search report ID, location or source")}
                />
                {historySearch && <button type="button" onClick={() => setHistorySearch('')} aria-label={t("Clear search")}>×</button>}
              </label>
            )}
            {history.length === 0 ? (
              <div className="empty-history">
                <div className="empty-history-icon"><FileSearch size={21} /></div>
                <div><strong>{t("No reports analysed yet")}</strong><span>{t("Your completed analyses will appear here. Try the clearly labelled sample demo to explore the workflow.")}</span></div>
                <button onClick={loadDemo}>{t("Try sample")} <ArrowRight size={14} /></button>
              </div>
            ) : filteredHistory.length === 0 ? (
              <div className="empty-history history-no-match">
                <div className="empty-history-icon"><FileSearch size={21} /></div>
                <div><strong>{t("No reports match this search")}</strong><span>{t("Try another report ID, location or water source.")}</span></div>
              </div>
            ) : (
              <div className="history-table-wrap">
                <table className="history-table">
                  <thead><tr><th>{t("REPORT ID")}</th><th>{t("LOCATION")}</th><th>{t("CREATED")}</th><th>{t("TYPE")}</th><th>{t("FINGERPRINT")}</th><th>{t("ACTION")}</th></tr></thead>
                  <tbody>
                    {filteredHistory.map((item) => (
                      <tr key={item.report_id}>
                        <td><span className="report-id"><FileText size={14} />{item.report_id.slice(0, 8)}</span></td>
                        <td>{item.metadata?.location || t('Not specified')}</td>
                        <td>{new Date(item.created_at).toLocaleString()}</td>
                        <td><span className="history-type">{item.data_origin === 'demo' ? t('Demo') : t('User report')}</span></td>
                        <td><code>{item.fingerprint_sha256.slice(0, 14)}…</code></td>
                        <td>
                          <div className="history-row-actions">
                            <button type="button" className="history-open-button" aria-label={t('Open report') + ' ' + item.report_id.slice(0, 8)} onClick={() => { setResult(item); setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100) }}>{t("Open report")} <ArrowUpRight size={13} /></button>
                            <button type="button" className="history-delete-button" aria-label={t('Delete report') + ' ' + item.report_id.slice(0, 8)} onClick={() => { setPendingDelete(item); setDeleteError('') }}>{t("Delete")}</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {pendingDelete && (
            <div className="detail-dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !deletingReport) setPendingDelete(null) }}>
              <section className="detail-dialog delete-report-dialog" role="dialog" aria-modal="true" aria-labelledby="delete-report-title">
                <div className="detail-dialog-header">
                  <div>
                    <div className="eyebrow">{t("REPORT HISTORY")}</div>
                    <h3 id="delete-report-title">{t("Delete saved report?")}</h3>
                  </div>
                  <button type="button" className="icon-button" onClick={() => setPendingDelete(null)} disabled={deletingReport} aria-label={t("Close details")}><X size={19} /></button>
                </div>
                <div className="detail-dialog-body">
                  <p>{t("Are you sure you want to delete this saved report? This action cannot be undone.")}</p>
                  <strong>{pendingDelete.report_id}</strong>
                  {deleteError && <div className="error-banner">{deleteError}</div>}
                </div>
                <div className="detail-dialog-footer">
                  <button type="button" className="text-button" onClick={() => setPendingDelete(null)} disabled={deletingReport}>{t("Cancel")}</button>
                  <button type="button" className="history-confirm-delete" onClick={async () => {
                    setDeletingReport(true)
                    setDeleteError('')
                    try {
                      await deleteReport(pendingDelete.report_id)
                      setHistory((items) => items.filter((item) => item.report_id !== pendingDelete.report_id))
                      setResult((current) => current?.report_id === pendingDelete.report_id ? null : current)
                      setPendingDelete(null)
                    } catch (error) {
                      setDeleteError(error.message || t("Could not delete this report."))
                    } finally {
                      setDeletingReport(false)
                    }
                  }} disabled={deletingReport}>{deletingReport ? t("Deleting…") : t("Delete report")}</button>
                </div>
              </section>
            </div>
          )}

          <footer className="page-footer"><div className="footer-brand"><Droplet size={16} fill="currentColor" /> neerlens<span>.</span></div><span>{t("Built for clearer water evidence · SDG 6")}</span><span className="footer-disclaimer">{t("Not a laboratory or water-safety certification service.")}</span></footer>
        </div>
      </main>
    </div>
  )
}

function CalendarIcon(props) { return <Activity {...props} /> }
