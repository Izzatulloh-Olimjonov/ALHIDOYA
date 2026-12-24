
const BASE_URL = 'https://api.openadmindata.org/api/v1/uz'

export async function getUzbekistanLocations() {
  const [provinceResponse, districtResponse] = await Promise.all([
    fetch(`${BASE_URL}/province.json`),
    fetch(`${BASE_URL}/district.json`)
  ])

  if (!provinceResponse.ok) {
    throw new Error(`Viloyatlar API xatosi: ${provinceResponse.status}`)
  }

  if (!districtResponse.ok) {
    throw new Error(`Tumanlar API xatosi: ${districtResponse.status}`)
  }

  const provinceResult = await provinceResponse.json()
  const districtResult = await districtResponse.json()

  console.log('VILOYATLAR API:', provinceResult)
  console.log('TUMANLAR API:', districtResult)

  return {
  province: provinceResult.entities,
  district: districtResult.entities
}
}
