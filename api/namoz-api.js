
export default async function handler(req, res) {
  try {
    const region = req.query.region

    if (!region || typeof region !== 'string') {
      return res.status(400).json({
        error: 'Hudud ko‘rsatilmagan.'
      })
    }

    const params = new URLSearchParams({
      region,
      lang: 'lotin',
      period: 'today',
      format: 'json'
    })

    const response = await fetch(
      `https://namoz-vaqti.uz/index.php?${params}`
    )

    const data = await response.text()

    res.setHeader(
      'Content-Type',
      response.headers.get('content-type') || 'application/json'
    )

    return res.status(response.status).send(data)

  } catch (error) {
    console.error('Namoz API xatosi:', error)

    return res.status(502).json({
      error: 'Namoz vaqtlarini olishda server xatosi.'
    })
  }
}
