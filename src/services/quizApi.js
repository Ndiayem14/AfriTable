// The ONLY file that talks to an outside service (REST Countries).
// It adds an optional "fun fact" to quiz answers. If the request fails or is slow,
// it returns null and the quiz keeps working without it.
const TIMEOUT_MS = 3000

export async function fetchCountryFact(countryName) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
  try {
    const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=population,capital,area`
    const res = await fetch(url, { signal: controller.signal })
    if (!res.ok) return null
    const data = await res.json()
    const c = Array.isArray(data) ? data[0] : null
    if (!c) return null
    const pop = c.population ? `${(c.population / 1e6).toFixed(1)} million people` : null
    const capital = Array.isArray(c.capital) ? c.capital[0] : null
    return [capital && `Capital: ${capital}`, pop && `Population: ${pop}`].filter(Boolean).join(' · ') || null
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
