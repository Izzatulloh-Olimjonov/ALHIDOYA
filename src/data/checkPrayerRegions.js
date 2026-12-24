
import { prayerRegionMap } from './prayerRegions.js'

export async function checkPrayerRegions() {
  const entries = Object.entries(prayerRegionMap)

  // Bir xil sluglarni takroran tekshirmaslik
  const uniqueRegions = [
    ...new Set(entries.map(([, slug]) => slug))
  ]

  const results = []
  let index = 0

  // Bir vaqtda 4 ta so‘rov yuboriladi
  async function worker() {
    while (index < uniqueRegions.length) {
      const slug = uniqueRegions[index++]

      try {
        const params = new URLSearchParams({
          region: slug,
          lang: 'lotin',
          period: 'today',
          format: 'json'
        })

        const response = await fetch(`/namoz-api?${params}`)

        results.push({
          slug,
          status: response.status,
          success: response.ok
        })
      } catch (error) {
        results.push({
          slug,
          status: 'NETWORK ERROR',
          success: false
        })
      }
    }
  }

  await Promise.all(
    Array.from({ length: 4 }, () => worker())
  )

  const failed = results.filter(item => !item.success)

  const failedDetails = failed.map(item => ({
    ...item,
    districtIds: entries
      .filter(([, slug]) => slug === item.slug)
      .map(([id]) => id)
      .join(', ')
  }))

  console.log('JAMI TEKSHIRILDI:', results.length)
  console.log('ISHLAYDIGAN:', results.length - failed.length)
  console.log('XATOLIK:', failed.length)

  console.table(failedDetails)

  return { results, failed: failedDetails }
}
