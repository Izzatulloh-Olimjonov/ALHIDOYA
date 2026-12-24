import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab
} from 'adhan'

const BASE_URL = import.meta.env.DEV
  ? '/namoz-api'
  : '/api/namoz-api'

const fallbackDistrictIds = new Set([
  'UZB001D002', // Ulug'nor
  'UZB001D007', // Bo'z
  'UZB003D003', // Yangiobod
  'UZB003D006'  // Sharof Rashidov
])

function formatTime(date) {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tashkent',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(date)
}


function calculatePrayerTimes(district) {
  const lat = Number(district?.lat)
  const lon = Number(district?.lon)

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    throw new Error('Hudud koordinatalari topilmadi.')
  }

  const coordinates = new Coordinates(lat, lon)
  const params = CalculationMethod.MuslimWorldLeague()

  params.madhab = Madhab.Hanafi

  const times = new PrayerTimes(
    coordinates,
    new Date(),
    params
  )

  const result = {
    bomdod: times.fajr,
    quyosh: times.sunrise,
    peshin: times.dhuhr,
    asr: times.asr,
    shom: times.maghrib,
    xufton: times.isha
  }

  for (const [name, value] of Object.entries(result)) {
    if (!(value instanceof Date) || Number.isNaN(value.getTime())) {
      throw new Error(`${name} vaqtini hisoblab bo‘lmadi.`)
    }
  }

  return Object.fromEntries(
    Object.entries(result).map(([key, value]) => [
      key,
      formatTime(value)
    ])
  )
}


export async function getPrayerTimes(region, district = null) {
  // Ushbu 4 hudud to'g'ridan-to'g'ri koordinatalar bilan hisoblanadi
  if (fallbackDistrictIds.has(district?.id)) {
    console.info(`${district.name_local}: koordinatalar orqali hisoblanmoqda.`)
    return calculatePrayerTimes(district)
  }

  const params = new URLSearchParams({
    region,
    lang: 'lotin',
    period: 'today',
    format: 'json'
  })

  const response = await fetch(`${BASE_URL}?${params}`)

  if (!response.ok) {
    throw new Error(`Namoz API xatosi: ${response.status}`)
  }

  const result = await response.json()
  return result.today.times
}
