
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Compass, MapPin, LocateFixed } from 'lucide-vue-next'

const latitude = ref(null)
const longitude = ref(null)
const qiblaAngle = ref(null)
const heading = ref(null)

const loading = ref(false)
const sensorActive = ref(false)
const error = ref('')
const sensorMessage = ref('Kompas hali ishga tushmagan.')

const KAABA_LAT = 21.4225
const KAABA_LNG = 39.8261

let orientationHandler = null

function calculateQibla(lat, lng) {
  const rad = value => value * Math.PI / 180
  const deg = value => value * 180 / Math.PI

  const lat1 = rad(lat)
  const lat2 = rad(KAABA_LAT)
  const deltaLng = rad(KAABA_LNG - lng)

  const y = Math.sin(deltaLng) * Math.cos(lat2)
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLng)

  return (deg(Math.atan2(y, x)) + 360) % 360
}

// Sahifa ochilishi bilan joylashuvni aniqlash
function findLocation() {
  if (!navigator.geolocation) {
    error.value = 'Brauzer joylashuvni aniqlashni qo‘llab-quvvatlamaydi.'
    return
  }

  loading.value = true
  error.value = ''

  navigator.geolocation.getCurrentPosition(
    position => {
      latitude.value = position.coords.latitude
      longitude.value = position.coords.longitude

      qiblaAngle.value = calculateQibla(
        latitude.value,
        longitude.value
      )

      loading.value = false
    },
    () => {
      error.value = 'Joylashuvga ruxsat berilmadi.'
      loading.value = false
    },
    {
      enableHighAccuracy: true,
      timeout: 15000
    }
  )
}

function handleOrientation(event) {
  let direction = null

  if (typeof event.webkitCompassHeading === 'number') {
    direction = event.webkitCompassHeading
  } else if (typeof event.alpha === 'number') {
    direction = (360 - event.alpha + 360) % 360
  }

  if (direction !== null) {
    heading.value = direction
    sensorActive.value = true
    sensorMessage.value = 'Kompas faol. Telefonni aylantiring.'
  }
}

async function startCompass() {
  error.value = ''

  if (!window.DeviceOrientationEvent) {
    sensorMessage.value = 'Qurilmada kompas sensori mavjud emas.'
    return
  }

  try {
    if (
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      const permission =
        await DeviceOrientationEvent.requestPermission()

      if (permission !== 'granted') {
        sensorMessage.value = 'Kompasga ruxsat berilmadi.'
        return
      }
    }

    if (orientationHandler) {
      window.removeEventListener(
        'deviceorientation',
        orientationHandler
      )
    }

    orientationHandler = handleOrientation

    window.addEventListener(
      'deviceorientation',
      orientationHandler
    )

    sensorMessage.value = 'Kompas sensori ma’lumotlari kutilmoqda...'
  } catch (e) {
    console.error('Kompas xatosi:', e)
    sensorMessage.value = 'Kompasni ishga tushirib bo‘lmadi.'
  }
}

function getDirection(angle) {
  if (angle < 22.5 || angle >= 337.5) return 'Shimol'
  if (angle < 67.5) return 'Shimoli-sharq'
  if (angle < 112.5) return 'Sharq'
  if (angle < 157.5) return 'Janubi-sharq'
  if (angle < 202.5) return 'Janub'
  if (angle < 247.5) return 'Janubi-g‘arb'
  if (angle < 292.5) return 'G‘arb'
  return 'Shimoli-g‘arb'
}

onMounted(() => {
  findLocation()
})

onUnmounted(() => {
  if (orientationHandler) {
    window.removeEventListener('deviceorientation', orientationHandler)
    window.removeEventListener('deviceorientationabsolute', orientationHandler)
  }
})
</script>


<template>
  <main class="qibla-page">
    <header class="qibla-header">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="17" />
        Bosh sahifa
      </RouterLink>

      <div class="qibla-logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL <strong>HIDOYA</strong></div>
    </header>

    <section class="qibla-hero">
      <span class="qibla-label">IBODAT VA YO‘NALISH</span>
      <h1>Qibla yo‘nalishi</h1>
      <p>Ka’ba tomon yo‘nalishni o‘z joylashuvingiz orqali aniqlang.</p>
    </section>

    <section class="qibla-content">
      <div class="compass-card">
        <div class="compass-title">
          <Compass :size="22" />
          <h2>Qibla kompasi</h2>
        </div>

        <div class="compass">
          <span class="north">N</span>
          <span class="east">E</span>
          <span class="south">S</span>
          <span class="west">W</span>

          <div
  class="qibla-needle"
  :style="{
    rotate: `${qiblaAngle !== null && heading !== null
      ? qiblaAngle - heading
      : 0}deg`
  }"
>
  <div class="needle-top"></div>
  <div class="needle-bottom"></div>
</div>

<div class="compass-center"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg></div>

            <div class="compass-center"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg></div>
          </div>
        </div>

        <div v-if="qiblaAngle !== null" class="angle-result">
          <span>QIBLA BURCHAGI</span>
          <strong>{{ qiblaAngle.toFixed(1) }}°</strong>
          <p>{{ getDirection(qiblaAngle) }} tomondan hisoblangan</p>
        </div>

        <div v-else class="angle-result">
          <span>QIBLA BURCHAGI</span>
          <strong>--°</strong>
          <p>Joylashuvni aniqlang</p>
        </div>

        <button
  class="location-button"
  @click="startCompass"
>
  <Compass :size="18" />
  Kompasni ishga tushirish
</button>

<p class="sensor-status">
  {{ sensorMessage }}
</p>

<p v-if="error" class="error-message">
  {{ error }}
</p>

<div v-if="qiblaAngle !== null" class="coordinates">
  <MapPin :size="15" />
  Joylashuv aniqlandi:
  {{ latitude.toFixed(4) }}, {{ longitude.toFixed(4) }}
</div>

<div v-if="heading !== null" class="coordinates">
  Qurilma yo‘nalishi: {{ heading.toFixed(1) }}°
</div>

      <div class="qibla-info">
        <div class="info-icon">
          <MapPin :size="23" />
        </div>
        <h3>Qanday foydalaniladi?</h3>
        <p>
          Joylashuvingizni aniqlash tugmasini bosing va brauzerda
          joylashuvga ruxsat bering.
        </p>
        <p>
          Kompasdagi oltin ko‘rsatkich shimolga nisbatan hisoblangan
          Qibla burchagini ko‘rsatadi.
        </p>
        <p class="note">
          Eslatma: bu ko‘rinish haqiqiy magnit kompas emas.
          Qurilmani aylantirganda ko‘rsatkich avtomatik aylanmaydi.
          Aniqlik uchun joylashuv va kompas o‘lchovlarini tekshiring.
        </p>
      </div>
    </section>

    <footer class="qibla-footer">
      © 2026 Al Hidoya. Barcha huquqlar himoyalangan.
    </footer>
  </main>
</template>

<style scoped>
.qibla-page {
  min-height: 100vh;
  padding-bottom: 30px;
  color: #edf5ef;
  background: #071c16;
}

.qibla-header {
  height: 72px;
  padding: 0 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,.08);
  background: rgba(7,20,15,.85);
}

.back-link {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #a8bcae;
  text-decoration: none;
  font-size: 13px;
}

.qibla-logo {
  font-size: 19px;
  letter-spacing: 1.5px;
}

.qibla-logo strong {
  color: #c9a45c;
}

.qibla-hero {
  padding: 70px 20px 45px;
  text-align: center;
  background: radial-gradient(ellipse at center, rgba(35,100,67,.2), transparent 70%);
}

.qibla-label {
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 3px;
}

.qibla-hero h1 {
  margin-top: 17px;
  font-size: clamp(32px,5vw,46px);
}

.qibla-hero p {
  margin-top: 13px;
  color: #91a99a;
  font-size: 13px;
}

.qibla-content {
  width: min(950px,90%);
  margin: 0 auto 60px;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  gap: 22px;
  align-items: center;
}

.compass-card,
.qibla-info {
  padding: 30px;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 22px;
  background: rgba(255,255,255,.04);
}

.compass-title {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #c9a45c;
}

.compass-title h2 {
  color: #edf5ef;
  font-size: 19px;
}

.compass {
  width: 250px;
  height: 250px;
  margin: 35px auto 25px;
  position: relative;
  border: 2px solid rgba(201,164,92,.55);
  border-radius: 50%;
  background: radial-gradient(circle, #16382a, #0a2118);
  box-shadow: 0 0 35px rgba(201,164,92,.08);
}

.compass::before,
.compass::after {
  content: '';
  position: absolute;
  background: rgba(201,164,92,.2);
}

.compass::before {
  width: 1px;
  height: 85%;
  top: 7.5%;
  left: 50%;
}

.compass::after {
  height: 1px;
  width: 85%;
  left: 7.5%;
  top: 50%;
}

.compass span {
  position: absolute;
  color: #c9a45c;
  font-size: 13px;
  font-weight: 700;
}

.north { top: 12px; left: 50%; transform: translateX(-50%); }
.south { bottom: 12px; left: 50%; transform: translateX(-50%); }
.east { right: 13px; top: 50%; transform: translateY(-50%); }
.west { left: 13px; top: 50%; transform: translateY(-50%); }

.compass-inner {
  position: absolute;
  inset: 40px;
  border: 1px solid rgba(201,164,92,.25);
  border-radius: 50%;
}

.qibla-needle {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 34px;
  height: 125px;
  margin-left: -17px;
  margin-top: -62.5px;
  transform: none;
  transform-origin: center;
  transition: rotate .1s linear;
  z-index: 2;
}

.needle-top,
.needle-bottom {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 11px solid transparent;
  border-right: 11px solid transparent;
}

.needle-top {
  top: 0;
  border-bottom: 60px solid #c9a45c;
}

.needle-bottom {
  bottom: 0;
  border-top: 60px solid #829488;
}

.compass-center {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: 50%;
  transform: translate(-50%,-50%);
  width: 29px;
  height: 29px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #071c16;
  background: #e3c47f;
}

.angle-result {
  text-align: center;
}

.angle-result span {
  color: #91a99a;
  font-size: 10px;
  letter-spacing: 2px;
}

.angle-result strong {
  display: block;
  margin-top: 8px;
  color: #c9a45c;
  font-size: 38px;
}

.angle-result p {
  margin-top: 5px;
  color: #91a99a;
  font-size: 12px;
}

.location-button {
  width: 100%;
  margin-top: 24px;
  padding: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 1px solid #c9a45c;
  border-radius: 12px;
  color: #102319;
  background: #c9a45c;
  font-weight: 600;
  cursor: pointer;
}

.location-button:disabled {
  opacity: .6;
  cursor: wait;
}

.error-message {
  margin-top: 14px;
  color: #e6a49a;
  font-size: 12px;
  line-height: 1.6;
}

.coordinates {
  margin-top: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: #91a99a;
  font-size: 11px;
}

.info-icon {
  color: #c9a45c;
}

.qibla-info h3 {
  margin-top: 20px;
  font-size: 20px;
}

.qibla-info p {
  margin-top: 15px;
  color: #a8bcae;
  font-size: 13px;
  line-height: 1.9;
}

.qibla-info .note {
  padding: 13px;
  border-radius: 12px;
  color: #c9a45c;
  background: rgba(201,164,92,.08);
  font-size: 11px;
}

.qibla-footer {
  padding: 25px;
  color: #829488;
  font-size: 11px;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.07);
}

@media(max-width:700px) {
  .qibla-content {
    grid-template-columns: 1fr;
  }

  .qibla-hero {
    padding: 50px 20px 35px;
  }

  .compass-card,
  .qibla-info {
    padding: 22px;
  }
}

.sensor-status {
  margin-top: 13px;
  color: #c9a45c;
  font-size: 12px;
  text-align: center;
}

.logo {
  color: #c9a45c !important;
}

.logo,
.logo span,
.logo strong,
.logo .logo-symbol,
.footer-logo,
.footer-logo span,
.footer-logo strong {
  color: #c9a45c !important;
}

.qibla-logo,
.qibla-logo strong {
  color: #c9a45c !important;
}
</style>
