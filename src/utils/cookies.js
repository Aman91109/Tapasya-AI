const CONSENT_COOKIE = 'tapasya_cookie_consent'
const DRAFT_COOKIE = 'tapasya_contact_draft'

export function setCookie(name, value, days = 180) {
  if (typeof document === 'undefined') return
  const expires = new Date(Date.now() + days * 864e5).toUTCString()
  const secure = window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secure}`
}

export function getCookie(name) {
  if (typeof document === 'undefined') return null
  const prefix = `${name}=`
  const parts = document.cookie.split('; ')
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return decodeURIComponent(part.slice(prefix.length))
    }
  }
  return null
}

export function deleteCookie(name) {
  if (typeof document === 'undefined') return
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`
}

export function getConsentStatus() {
  return getCookie(CONSENT_COOKIE)
}

export function saveConsentStatus(status) {
  setCookie(CONSENT_COOKIE, status, 180)
}

export function saveFormDraft(form) {
  try {
    setCookie(DRAFT_COOKIE, JSON.stringify(form), 7)
  } catch {
    // Ignore storage quota / serialization issues
  }
}

export function loadFormDraft() {
  try {
    const raw = getCookie(DRAFT_COOKIE)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object') {
      return {
        name: typeof parsed.name === 'string' ? parsed.name : '',
        school: typeof parsed.school === 'string' ? parsed.school : '',
        email: typeof parsed.email === 'string' ? parsed.email : '',
        phone: typeof parsed.phone === 'string' ? parsed.phone : '',
        message: typeof parsed.message === 'string' ? parsed.message : '',
      }
    }
  } catch {
    return null
  }
  return null
}

export function clearFormDraft() {
  deleteCookie(DRAFT_COOKIE)
}

let gaInitialized = false

export function initGoogleAnalytics() {
  if (typeof window === 'undefined' || gaInitialized) return
  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID
  if (!measurementId || measurementId === 'G-XXXXXXXXXX') return

  gaInitialized = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId, { anonymize_ip: true })

  if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`)) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    document.head.appendChild(script)
  }
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
  window.gtag('event', eventName, params)
}
