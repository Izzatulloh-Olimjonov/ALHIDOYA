<style src="../style.css"></style>
<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getPrayerTimes } from '../data/prayer.js'
import { getUzbekistanLocations } from '../data/locations.js'
import { prayerRegionMap } from '../data/prayerRegions.js'
import {
  BookOpen,
  Clock,
  Heart,
  HandHeart,
  Compass,
  CalendarDays,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  Play,
  UserRound,
  Home,
  GraduationCap,
  ShieldAlert
} from 'lucide-vue-next'

const menuOpen = ref(false)

const navigation = [
  { name: 'Bosh sahifa', href: '/', icon: Home },
  { name: "Qur'on", href: '/quran', icon: BookOpen },
  { name: 'Ilmlar', href: '/knowledge', icon: GraduationCap },
  { name: 'Zikr', href: '/dhikr', icon: Heart },
  { name: 'Qibla', href: '/qibla', icon: Compass },
  { name: 'Hisob', href: '/account', icon: UserRound }
]

const features = [
  {
    icon: BookOpen,
    title: "Qur'oni Karim",
    description: "Qur'on oyatlari va tarjimalari.",
    href: '/quran'
  },
  {
    icon: Clock,
    title: 'Namoz vaqtlari',
    description: 'Hududingizdagi namoz vaqtlari.',
    href: '#prayer'
  },
  {
    icon: Heart,
    title: 'Zikr va tasbeh',
    description: 'Kundalik zikrlar.',
    href: '/dhikr'
  },
  {
    icon: HandHeart,
    title: 'Islomiy ilmlar',
    description: 'Hukm va hadislar.',
    href: '/knowledge'
  },
  {
    icon: Compass,
    title: 'Qibla yo‘nalishi',
    description: 'Qibla yo‘nalishini aniqlash.',
    href: '/qibla'
  },
  {
    icon: CalendarDays,
    title: 'Hijriy taqvim',
    description: 'Islomiy sanalar.',
    href: '/calendar'
  }
]

const reciters = [
  {
    id: 'abdulbasit',
    name: 'Shayx Abdulbasit Abdussamad',
    image: '/reciters/abdelbasset.jpeg'
  },
  {
    id: 'afasy',
    name: 'Shayx Mishari Rashid Al-Afasy',
    image: '/reciters/alafasy.jpeg'
  },
  {
    id: 'maher',
    name: 'Shayx Maher Al-Muaiqly',
    image: '/reciters/Maher.jfif'
  },
  {
    id: 'sudais',
    name: 'Shayx Abdurahmon Sudays',
    image: '/reciters/sudais.jfif'
  },
  {
    id: 'luhaidan',
    name: 'Shayx Muhammad Luhaidan',
    image: '/reciters/Luhaidan.jpg'
  },
  {
    id: 'ayyub',
    name: 'Shayx Muhammad Ayyub',
    image: '/reciters/Muhammad_Ayyub.jpeg'
  },
  {
    id: 'shuraim',
    name: 'Shayx Saud Al-Shuraim',
    image: '/reciters/sheikh-shureim.jpg'
  },
  {
    id: 'yasser',
    name: 'Shayx Yasser Al-Dosari',
    image: '/reciters/dosari.jfif'
  },
  {
    id: 'ahmad',
    name: 'Shayx Ahmad bin Talib',
    image: '/reciters/ahmad.jfif'
  },
  {
    id: 'nasser',
    name: 'Shayx Nasser Al-Qatami',
    image: '/reciters/nasser.jfif'
  },
  {
    id: 'khalid',
    name: 'Shayx Xolid bin Jalil',
    image: '/reciters/halid.jpg'
  },
  {
    id: 'badr',
    name: 'Shayx Badr Al-Turki',
    image: '/reciters/badr.jfif'
  }
]

// HUDUDLAR

const locations = ref([])
const selectedRegion = ref('')
const selectedDistrict = ref('')
const loadingLocations = ref(true)
const locationError = ref('')
const districts = ref([])
const allDistricts = ref([])

function normalizeName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[ʻʼ'`‘’]/g, '')
    .trim()
}

function changeRegion() {
  selectedDistrict.value = ''

  districts.value = allDistricts.value.filter(
    item => String(item.parent_id) === String(selectedRegion.value)
  )
}

// NAMOZ BILDIRISHNOMALARI

const notificationsEnabled = ref(false)
const notificationStatus = ref('')

const enablePrayerNotifications = async () => {
  if (!('Notification' in window)) {
    notificationStatus.value =
      'Brauzeringiz bildirishnomalarni qo‘llab-quvvatlamaydi.'
    return
  }

  try {
    const permission = await Notification.requestPermission()

    if (permission === 'granted') {
      notificationsEnabled.value = true
      localStorage.setItem('alHidoyaPrayerNotifications', 'true')
      notificationStatus.value = 'Bildirishnomalar yoqildi.'
    } else {
      notificationsEnabled.value = false
      notificationStatus.value = 'Bildirishnomalarga ruxsat berilmadi.'
    }
  } catch (error) {
    notificationStatus.value = 'Bildirishnomani yoqishda xatolik yuz berdi.'
    console.error(error)
  }
}

const disablePrayerNotifications = () => {
  notificationsEnabled.value = false
  localStorage.setItem('alHidoyaPrayerNotifications', 'false')
  notificationStatus.value = 'Bildirishnomalar o‘chirildi.'
}

const togglePrayerNotifications = () => {
  if (notificationsEnabled.value) {
    disablePrayerNotifications()
  } else {
    enablePrayerNotifications()
  }
}

// NAMOZ VAQTLARI

const prayerTimes = ref(null)
const loadingPrayerTimes = ref(false)
const prayerError = ref('')

const prayerSchedule = [
  { key: 'bomdod', name: 'Bomdod' },
  { key: 'peshin', name: 'Peshin' },
  { key: 'asr', name: 'Asr' },
  { key: 'shom', name: 'Shom' },
  { key: 'xufton', name: 'Xufton' }
]

// SOAT VA HISOBLAGICH

const clockNow = ref(Date.now())
let clockInterval = null

const nextPrayerInfo = computed(() => {
  if (!prayerTimes.value) return null

  const now = new Date(clockNow.value)
  const today = new Date(now)
  today.setHours(0, 0, 0, 0)

  for (const prayer of prayerSchedule) {
    const time = prayerTimes.value[prayer.key]

    if (!time) continue

    const match = String(time).match(/(\d{1,2}):(\d{2})/)
    if (!match) continue

    const prayerDate = new Date(today)

    prayerDate.setHours(
      Number(match[1]),
      Number(match[2]),
      0,
      0
    )

    if (prayerDate.getTime() > now.getTime()) {
      return {
        name: prayer.name,
        time: String(time),
        timestamp: prayerDate.getTime()
      }
    }
  }

  const bomdod = prayerTimes.value.bomdod
  const match = bomdod && String(bomdod).match(/(\d{1,2}):(\d{2})/)

  if (!match) return null

  const tomorrowBomdod = new Date(today)
  tomorrowBomdod.setDate(tomorrowBomdod.getDate() + 1)

  tomorrowBomdod.setHours(
    Number(match[1]),
    Number(match[2]),
    0,
    0
  )

  return {
    name: 'Bomdod',
    time: String(bomdod),
    timestamp: tomorrowBomdod.getTime()
  }
})

const countdown = computed(() => {
  if (!nextPrayerInfo.value) return null

  const difference = Math.max(
    0,
    nextPrayerInfo.value.timestamp - clockNow.value
  )

  const totalSeconds = Math.floor(difference / 1000)

  return {
    hours: String(Math.floor(totalSeconds / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSeconds % 60).padStart(2, '0')
  }
})

// NAMOZ VAQTIDA BILDIRISHNOMA

const checkPrayerNotification = () => {
  if (!notificationsEnabled.value) return
  if (!prayerTimes.value) return
  if (!('Notification' in window)) return
  if (Notification.permission !== 'granted') return

  const now = new Date(clockNow.value)

  const currentMinutes =
    now.getHours() * 60 + now.getMinutes()

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-')

  for (const prayer of prayerSchedule) {
    const time = prayerTimes.value[prayer.key]
    if (!time) continue

    const match = String(time).match(/(\d{1,2}):(\d{2})/)
    if (!match) continue

    const prayerMinutes =
      Number(match[1]) * 60 + Number(match[2])

    if (currentMinutes !== prayerMinutes) continue

    const storageKey = `alHidoya-${today}-${prayer.key}`

    if (localStorage.getItem(storageKey) === 'sent') continue

    new Notification(`${prayer.name} namozi vaqti kirdi`, {
      body: `${prayer.name} namozining vaqti bo‘ldi. Al Hidoya.`,
      icon: '/favicon.ico'
    })

    localStorage.setItem(storageKey, 'sent')
  }
}

// HUDUDLARNI YUKLASH VA PROFILNI TIKLASH

onMounted(async () => {
  try {
    const result = await getUzbekistanLocations()

    locations.value = result.province || []
    allDistricts.value = result.district || []

    const savedProfile = JSON.parse(
      localStorage.getItem('alHidoyaProfile') || '{}'
    )

    if (savedProfile.region && savedProfile.district) {
      const savedRegion = locations.value.find(
        item =>
          normalizeName(item.name_local) ===
          normalizeName(savedProfile.region)
      )

      if (savedRegion) {
        selectedRegion.value = savedRegion.id

        districts.value = allDistricts.value.filter(
          item => String(item.parent_id) === String(savedRegion.id)
        )

        const savedDistrict = districts.value.find(
          item =>
            normalizeName(item.name_local) ===
            normalizeName(savedProfile.district)
        )

        if (savedDistrict) {
          selectedDistrict.value = savedDistrict.id
        }
      }
    }
  } catch (error) {
    locationError.value = 'Hududlarni yuklashda xatolik yuz berdi.'
    console.error(error)
  } finally {
    loadingLocations.value = false
  }
})

// BILDIRISHNOMA HOLATINI TIKLASH VA SOATNI YANGILASH

onMounted(() => {
  notificationsEnabled.value =
    'Notification' in window &&
    localStorage.getItem('alHidoyaPrayerNotifications') === 'true' &&
    Notification.permission === 'granted'

  clockInterval = setInterval(() => {
    clockNow.value = Date.now()
    checkPrayerNotification()
  }, 1000)
})

onUnmounted(() => {
  if (clockInterval) {
    clearInterval(clockInterval)
  }
})

// TANLANGAN TUMAN BO‘YICHA NAMOZ VAQTLARI

watch(selectedDistrict, async (districtId) => {
  if (!districtId) {
    prayerTimes.value = null
    prayerError.value = ''
    return
  }

  const district = allDistricts.value.find(
    item => String(item.id) === String(districtId)
  )

  const region = prayerRegionMap[districtId]

  const fallbackIds = [
    'UZB001D002',
    'UZB001D007',
    'UZB003D003',
    'UZB003D006'
  ]

  if (!region && !fallbackIds.includes(districtId)) {
    prayerTimes.value = null
    prayerError.value =
      'Bu hudud uchun namoz vaqtlari hali ulanmagan.'
    return
  }

  loadingPrayerTimes.value = true
  prayerError.value = ''
  prayerTimes.value = null

  try {
    prayerTimes.value = await getPrayerTimes(region, district)
  } catch (error) {
    prayerError.value =
      'Namoz vaqtlarini yuklashda xatolik yuz berdi.'
    console.error(error)
  } finally {
    loadingPrayerTimes.value = false
  }
})
</script>

<template>
  <div class="site-wrapper">

    <!-- HEADER -->
    <header class="header">
      <div class="container nav-container">

        <RouterLink to="/" class="logo">
  <span class="logo-symbol">۞</span>
  <span>AL <strong>HIDOYA</strong></span>
</RouterLink>

        <button
          class="menu-toggle"
          @click="menuOpen = !menuOpen"
          aria-label="Menyuni ochish"
        >
          <X v-if="menuOpen" :size="23" />
          <Menu v-else :size="23" />
        </button>

        <nav :class="['navigation', { 'nav-open': menuOpen }]">
  <template v-for="item in navigation" :key="item.href">
    <a
      v-if="item.href === '#prayer'"
      :href="item.href"
      @click="menuOpen = false"
    >
      {{ item.name }}
    </a>

    <RouterLink
      v-else
      :to="item.href"
      @click="menuOpen = false"
    >
      {{ item.name }}
    </RouterLink>
  </template>
</nav>

      </div>
    </header>
    <main id="home">

      <!-- NAMOZ VAQTLARI -->
      <section class="prayer-section" id="prayer">
        <div class="container prayer-container">

          <div class="prayer-heading">
            <div>
              <span class="section-label">IBODAT</span>
              <h2>Namoz vaqtlari</h2>
            </div>
          </div>

          <!-- HUDUD TANLASH -->
          <div class="location-selector">

            <select
              id="region"
              v-model="selectedRegion"
              @change="changeRegion"
              :disabled="loadingLocations"
            >
              <option value="" disabled>
                {{ loadingLocations ? 'Yuklanmoqda...' : 'Viloyatni tanlang' }}
              </option>

              <option
                v-for="region in locations"
                :key="region.id"
                :value="region.id"
              >
                {{ region.name_local }}
              </option>
            </select>

            <select
              id="district"
              v-model="selectedDistrict"
              :disabled="!selectedRegion || districts.length === 0"
            >
              <option value="" disabled>
                {{ selectedRegion ? 'Tumanni tanlang' : 'Avval viloyatni tanlang' }}
              </option>

              <option
                v-for="district in districts"
                :key="district.id"
                :value="district.id"
              >
                {{ district.name_local }}
              </option>
            </select>

            <p v-if="locationError">
              {{ locationError }}
            </p>

          </div>

          <!-- KEYINGI NAMOZGACHA HISOBLAGICH -->
          <div class="next-prayer-card">

            <div class="next-prayer-info">

              <span class="next-prayer-label">
                <Clock :size="16" />
                KEYINGI NAMOZ
              </span>

              <h3>
                {{ nextPrayerInfo?.name || 'Namoz vaqtlari' }}
              </h3>

              <p v-if="nextPrayerInfo">
                Namoz vaqti: {{ nextPrayerInfo.time }}
              </p>

              <p v-else-if="loadingPrayerTimes">
                Namoz vaqtlari yuklanmoqda...
              </p>

              <p v-else-if="prayerError">
                {{ prayerError }}
              </p>

              <p v-else>
                Hisoblagichni ko‘rish uchun hududingizni tanlang.
              </p>

              <button
                class="notification-toggle"
                @click="togglePrayerNotifications"
              >
                {{
                  notificationsEnabled
                    ? 'Bildirishnomalarni o‘chirish'
                    : 'Bildirishnomalarni yoqish'
                }}
              </button>

              <p
                v-if="notificationStatus"
                class="notification-status"
              >
                {{ notificationStatus }}
              </p>

            </div>

            <!-- HISOBLAGICH -->
            <div
              v-if="countdown"
              class="countdown-display"
            >

              <div class="countdown-unit">
                <strong>{{ countdown.hours }}</strong>
                <span>SOAT</span>
              </div>

              <span class="countdown-separator">:</span>

              <div class="countdown-unit">
                <strong>{{ countdown.minutes }}</strong>
                <span>DAQIQA</span>
              </div>

              <span class="countdown-separator">:</span>

              <div class="countdown-unit">
                <strong>{{ countdown.seconds }}</strong>
                <span>SONIYA</span>
              </div>

            </div>

          </div>

          <!-- BARCHA NAMOZ VAQTLARI -->
          <div class="prayer-list">

            <div class="prayer-item">
              <Sunrise class="prayer-icon" :size="22" />
              <span class="prayer-name">Bomdod</span>
              <strong>{{ prayerTimes?.bomdod || '--:--' }}</strong>
            </div>

            <div class="prayer-item">
              <Sun class="prayer-icon" :size="22" />
              <span class="prayer-name">Quyosh</span>
              <strong>{{ prayerTimes?.quyosh || '--:--' }}</strong>
            </div>

            <div class="prayer-item">
              <Sun class="prayer-icon" :size="22" />
              <span class="prayer-name">Peshin</span>
              <strong>{{ prayerTimes?.peshin || '--:--' }}</strong>
            </div>

            <div class="prayer-item">
              <Sunset class="prayer-icon" :size="22" />
              <span class="prayer-name">Asr</span>
              <strong>{{ prayerTimes?.asr || '--:--' }}</strong>
            </div>

            <div class="prayer-item">
              <Sunset class="prayer-icon" :size="22" />
              <span class="prayer-name">Shom</span>
              <strong>{{ prayerTimes?.shom || '--:--' }}</strong>
            </div>

            <div class="prayer-item">
              <Moon class="prayer-icon" :size="22" />
              <span class="prayer-name">Xufton</span>
              <strong>{{ prayerTimes?.xufton || '--:--' }}</strong>
            </div>

          </div>

          <p class="prayer-disclaimer">
            Namoz vaqtlari tanlangan hudud uchun yangilanadi.
          </p>

        </div>
      </section>

      <!-- ISLOMIY XIZMATLAR -->
      <section class="features-section">
        <div class="container">

          <div class="section-heading">
            <span class="section-label">AL HIDOYA</span>
            <h2>Islomiy xizmatlar</h2>
            <p>
              Kundalik ibodat va ilm olish uchun kerakli bo‘limlar.
            </p>
          </div>

          <div class="features-grid">

            <template
              v-for="feature in features"
              :key="feature.title"
            >

              <a
                v-if="feature.href === '#prayer'"
                :href="feature.href"
                class="feature-card"
              >
                <div class="feature-icon">
                  <component
                    :is="feature.icon"
                    :size="24"
                    :stroke-width="1.6"
                  />
                </div>

                <h3>{{ feature.title }}</h3>
                <p>{{ feature.description }}</p>

                <span class="feature-link">
                  Ochish <ArrowUpRight :size="14" />
                </span>
              </a>

              <RouterLink
                v-else
                :to="feature.href"
                class="feature-card"
              >
                <div class="feature-icon">
                  <component
                    :is="feature.icon"
                    :size="24"
                    :stroke-width="1.6"
                  />
                </div>

                <h3>{{ feature.title }}</h3>
                <p>{{ feature.description }}</p>

                <span class="feature-link">
                  Ochish <ArrowUpRight :size="14" />
                </span>
              </RouterLink>

            </template>

          </div>
        </div>
      </section>

      <!-- QUR'ON QORILARI -->
      <section class="reciters-section">
        <div class="container">

          <div class="section-heading">
            <span class="section-label">QUR'ON TILOVATI</span>
            <h2>Qur'on qorilari</h2>
            <p>
              Mashhur qorilarning go‘zal tilovatlarini tinglang.
            </p>
          </div>

          <div class="reciters-grid">

            <RouterLink
              v-for="qori in reciters"
              :key="qori.id"
              :to="{ path: '/quran', query: { qari: qori.id } }"
              class="reciter-card"
            >

              <div class="reciter-image">
                <img :src="qori.image" :alt="qori.name">

                <div class="reciter-image-overlay">
                  <Play :size="25" fill="currentColor" />
                </div>
              </div>

              <h3>{{ qori.name }}</h3>

              <span>Qur'on qorisi</span>

              <div class="reciter-link">
                Tilovatni tinglash
                <ArrowUpRight :size="15" />
              </div>

            </RouterLink>

          </div>
        </div>
      </section>

      <!-- KUNLIK ESLATMA -->
      <section class="quote-section" id="knowledge">
        <div class="container quote-content">

          <span class="section-label">KUNLIK ESLATMA</span>

          <h2>Ilm olish — doimiy izlanishdir.</h2>

          <p>
            Har kuni oz bo‘lsa ham foydali ilm o‘rganishga intiling.
          </p>

        </div>
      </section>

    </main>

    <!-- FOOTER -->
    <footer class="footer">
      <div class="container footer-content">

        <RouterLink to="/" class="logo footer-logo">
  <span class="logo-symbol">۞</span>
  <span>AL <strong>HIDOYA</strong></span>
</RouterLink>

        <p>Ilm. Iymon. Hidoyat.</p>

        <span class="copyright">
          © 2026 Al Hidoya. Barcha huquqlar himoyalangan.
        </span>

      </div>
    </footer>

  </div>
</template>


<style>

@import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #edf5ef;
  background: #071c16;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  scroll-behavior: smooth;

  --bg: #071c16;
  --bg-soft: #0b241b;
  --emerald: #123c2d;
  --green: #a8cbb7;
  --gold: #c9a45c;
  --white: #f1f7f2;
  --muted: #91a99a;
  --glass: rgba(255,255,255,.045);
  --glass-border: rgba(255,255,255,.10);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: 90px;
}

body {
  min-width: 320px;
  background: var(--bg);
}

a {
  color: inherit;
  text-decoration: none;
}

button, select {
  font: inherit;
}

.container {
  width: min(1180px, 90%);
  margin: auto;
}

/* HEADER */

.header {
  height: 76px;
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(7,28,22,.76);
  backdrop-filter: blur(24px) saturate(150%);
  -webkit-backdrop-filter: blur(24px) saturate(150%);
  border-bottom: 1px solid var(--glass-border);
}

.nav-container {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Playfair Display', serif;
  font-size: 21px;
  letter-spacing: 2px;
  color: var(--white);
}

.logo strong {
  font-weight: 600;
  color: var(--gold);
}

.logo-symbol {
  font-size: 30px;
  color: var(--gold);
}

.navigation {
  display: flex;
  align-items: center;
  gap: 29px;
}

.navigation a {
  color: #b3c7b9;
  font-size: 12px;
  transition: color .25s ease;
}

.navigation a:hover {
  color: var(--gold);
}

.header-button {
  padding: 11px 19px;
  border: 1px solid rgba(201,164,92,.45);
  border-radius: 30px;
  color: var(--white);
  font-size: 12px;
  transition: .25s;
}

.header-button:hover {
  background: rgba(201,164,92,.12);
  border-color: var(--gold);
}

.header-button span {
  color: var(--gold);
  margin-left: 7px;
}

.menu-toggle {
  display: none;
  background: transparent;
  border: 0;
  color: var(--white);
  font-size: 24px;
  cursor: pointer;
}

/* HERO */

.hero {
  min-height: 620px;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 80% 45%, rgba(30,91,65,.22), transparent 43%),
    linear-gradient(125deg,#071c16,#0a251b 65%,#071c16);
}

.hero-pattern {
  position: absolute;
  inset: 0;
  opacity: .10;
  background-image: radial-gradient(#c9a45c .7px,transparent .7px);
  background-size: 36px 36px;
  mask-image: linear-gradient(90deg,black,transparent);
}

.hero-content {
  min-height: 620px;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-text {
  padding: 55px 0;
}

.eyebrow,
.section-label {
  color: var(--gold);
  font-size: 10px;
  letter-spacing: 3px;
  font-weight: 600;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
}

.eyebrow span {
  width: 25px;
  height: 1px;
  background: var(--gold);
}

.hero h1 {
  margin-top: 27px;
  font-family: 'Playfair Display', serif;
  font-size: clamp(55px,6vw,78px);
  line-height: 1.13;
  font-weight: 500;
  letter-spacing: -2px;
}

.hero h1 span {
  color: var(--gold);
  font-style: italic;
}

.hero-description {
  max-width: 460px;
  margin-top: 23px;
  color: #a6bdb0;
  font-size: 13px;
  line-height: 1.95;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 32px;
}

.primary-button {
  display: inline-flex;
  align-items: center;
  padding: 14px 23px;
  border-radius: 30px;
  background: var(--gold);
  color: #17251b;
  font-size: 12px;
  font-weight: 700;
  transition: .25s;
}

.primary-button:hover {
  background: #ddbd7c;
  transform: translateY(-2px);
}

.primary-button span {
  margin-left: 12px;
}

.secondary-button {
  font-size: 12px;
  color: #d2ded5;
  border-bottom: 1px solid rgba(201,164,92,.5);
  padding-bottom: 6px;
}

.hero-note {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 35px;
  color: var(--muted);
  font-size: 11px;
}

.note-icon {
  display: flex;
  align-items: center;
  color: var(--gold);
}

/* HERO ART */

.hero-art {
  height: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.art-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: #1b6546;
  filter: blur(110px);
  opacity: .18;
}

.art-circle {
  position: absolute;
  border: 1px solid rgba(201,164,92,.16);
  border-radius: 50%;
}

.circle-one {
  width: 420px;
  height: 420px;
}

.circle-two {
  width: 355px;
  height: 355px;
}

.arch {
  position: relative;
  width: 275px;
  height: 365px;
  padding: 11px;
  border: 1px solid rgba(201,164,92,.45);
  border-radius: 145px 145px 16px 16px;
  background: rgba(255,255,255,.035);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
}

.arch-inner {
  height: 100%;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 135px 135px 10px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(160deg,rgba(255,255,255,.045),transparent);
}

.moon {
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--gold);
}

.arabic-text {
  font-family: 'Amiri',serif;
  font-size: 38px;
  color: #e8eee9;
  margin-top: 12px;
}

.arch-divider {
  width: 45px;
  height: 1px;
  background: var(--gold);
  margin: 22px 0;
}

.arch-inner p {
  color: var(--gold);
  font-family: 'Playfair Display',serif;
  font-size: 15px;
  letter-spacing: 4px;
}

.arch-inner > span {
  color: #a3b6a9;
  font-size: 8px;
  letter-spacing: 2px;
  margin-top: 10px;
}

.floating-card {
  position: absolute;
  right: -5px;
  bottom: 35px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 15px 19px;
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  background: rgba(255,255,255,.07);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  box-shadow: 0 15px 45px rgba(0,0,0,.16);
}

.floating-card > span {
  color: var(--gold);
  font-size: 23px;
}

.floating-card div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.floating-card strong {
  font-size: 11px;
  font-weight: 500;
}

.floating-card small {
  color: var(--muted);
  font-size: 9px;
}

.hero-bottom {
  position: absolute;
  bottom: 17px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--muted);
  letter-spacing: 3px;
  font-size: 9px;
  text-align: center;
}

.hero-bottom span {
  display: block;
  font-size: 18px;
  color: var(--gold);
  margin-bottom: 5px;
}

/* PRAYER */

.prayer-section {
  padding: 65px 0;
  background: #0a2119;
  border-top: 1px solid var(--glass-border);
  border-bottom: 1px solid var(--glass-border);
}

.prayer-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 30px;
}

.prayer-heading h2 {
  font-family: 'Playfair Display',serif;
  font-size: 33px;
  font-weight: 500;
  margin-top: 10px;
}

.location-selector {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
}

.location-selector label {
  color: #a7b9ad;
  font-size: 11px;
}

.location-selector select {
  min-width: 145px;
  padding: 10px 13px;
  color: var(--white);
  background: rgba(255,255,255,.055);
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  outline: none;
  font-size: 11px;
  backdrop-filter: blur(15px);
}

.location-selector select:focus {
  border-color: rgba(201,164,92,.6);
}

.location-selector select option {
  background: #10271e;
  color: white;
}

.location-selector select:disabled {
  opacity: .5;
  cursor: not-allowed;
}

.location-selector p {
  width: 100%;
  color: #e3a4a4;
  font-size: 11px;
}

.prayer-list {
  display: grid;
  grid-template-columns: repeat(6,1fr);
  gap: 13px;
}

.prayer-item {
  min-height: 140px;
  padding: 18px 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border: 1px solid var(--glass-border);
  border-radius: 17px;
  background: rgba(255,255,255,.035);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  transition: .25s;
}

.prayer-item:hover {
  background: rgba(255,255,255,.065);
  border-color: rgba(201,164,92,.35);
}

.prayer-icon {
  color: var(--gold);
  flex-shrink: 0;
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 0;
  color: var(--white);
  cursor: pointer;
}

.prayer-name {
  color: #afc1b4;
  font-size: 11px;
}

.prayer-item strong {
  color: var(--white);
  font-family: 'Playfair Display',serif;
  font-size: 22px;
  font-weight: 500;
}

.active-prayer {
  border-color: rgba(201,164,92,.55);
  background: rgba(201,164,92,.07);
}

.active-prayer strong {
  color: var(--gold);
}

.active-prayer small {
  color: var(--muted);
  font-size: 9px;
}

.prayer-disclaimer {
  margin-top: 17px;
  color: #82998a;
  font-size: 10px;
  line-height: 1.7;
}

/* FEATURES */

.features-section {
  padding: 95px 0;
  background:
    radial-gradient(ellipse at 50% 0%,rgba(24,75,51,.13),transparent 55%),
    var(--bg);
}

.section-heading {
  max-width: 650px;
  margin: 0 auto 48px;
  text-align: center;
}

.section-heading h2 {
  margin-top: 17px;
  font-family: 'Playfair Display',serif;
  font-size: clamp(32px,4vw,44px);
  font-weight: 500;
  line-height: 1.3;
}

.section-heading h2 span {
  color: var(--gold);
}

.section-heading p {
  margin-top: 15px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.9;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 17px;
}

.feature-card {
  position: relative;
  overflow: hidden;
  padding: 29px 26px;
  min-height: 225px;
  border: 1px solid var(--glass-border);
  border-radius: 20px;
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition: .3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  border-color: rgba(201,164,92,.38);
  background: rgba(255,255,255,.07);
}

.feature-icon {
  width: 49px;
  height: 49px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(201,164,92,.22);
  border-radius: 14px;
  background: rgba(201,164,92,.06);
  font-size: 21px;
}

.feature-card h3 {
  margin-top: 21px;
  font-family: 'Playfair Display',serif;
  font-size: 19px;
  font-weight: 500;
}

.feature-card p {
  min-height: 43px;
  margin-top: 10px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.8;
}

.feature-link {
  display: inline-block;
  margin-top: 19px;
  color: var(--gold);
  font-size: 10px;
}

/* REMINDER */

.quote-section {
  padding: 90px 0;
  text-align: center;
  background:
    radial-gradient(ellipse at center,rgba(28,77,52,.20),transparent 65%),
    #0a2119;
  border-top: 1px solid var(--glass-border);
}

.quote-content {
  max-width: 750px;
}

.quote-decoration {
  display: block;
  color: var(--gold);
  font-family: Georgia,serif;
  font-size: 75px;
  line-height: 1;
}

.quote-content h2 {
  margin-top: 15px;
  font-family: 'Playfair Display',serif;
  font-size: clamp(28px,4vw,40px);
  font-weight: 500;
  line-height: 1.45;
}

.quote-content p {
  margin-top: 15px;
  color: var(--muted);
  font-size: 12px;
}

.quote-line {
  width: 42px;
  height: 1px;
  margin: 27px auto 17px;
  background: var(--gold);
}

.quote-source {
  color: var(--gold);
  letter-spacing: 4px;
  font-size: 10px;
}

/* FOOTER */

.footer {
  padding: 30px 0;
  background: #061710;
  border-top: 1px solid var(--glass-border);
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.footer-logo {
  font-size: 18px;
}

.footer-logo .logo-symbol {
  font-size: 26px;
}

.footer-content > p,
.copyright {
  color: #849b8c;
  font-size: 10px;
}

/* RESPONSIVE */

@media(max-width: 950px) {
  .navigation {
    gap: 15px;
  }

  .navigation a {
    font-size: 10px;
  }

  .header-button {
    display: none;
  }

  .hero-content {
    grid-template-columns: 1fr .85fr;
  }

  .arch {
    transform: scale(.88);
  }

  .prayer-list {
    grid-template-columns: repeat(3,1fr);
  }
}

@media(max-width: 650px) {
  .container {
    width: 90%;
  }

  .header {
    height: 68px;
  }

  .logo {
    font-size: 19px;
  }

  .menu-toggle {
    display: block;
  }

  .navigation {
    display: none;
    position: absolute;
    top: 68px;
    left: 0;
    right: 0;
    padding: 15px 5%;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    background: rgba(7,28,22,.96);
    backdrop-filter: blur(25px);
    border-bottom: 1px solid var(--glass-border);
  }

  .navigation.nav-open {
    display: flex;
  }

  .navigation a {
    padding: 13px 0;
    font-size: 13px;
    border-bottom: 1px solid rgba(255,255,255,.05);
  }

  .hero,
  .hero-content {
    min-height: auto;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
  }

  .hero-text {
    padding: 58px 0 5px;
  }

  .hero h1 {
    font-size: clamp(48px,12vw,62px);
  }

  .hero-description {
    font-size: 12px;
  }

  .hero-note {
    margin-top: 25px;
  }

  .hero-art {
    height: 375px;
    margin-top: 0;
  }

  .arch {
    transform: scale(.76);
  }

  .circle-one {
    width: 320px;
    height: 320px;
  }

  .circle-two {
    width: 275px;
    height: 275px;
  }

  .floating-card {
    right: 0;
    bottom: 4px;
  }

  .hero-bottom {
    display: none;
  }

  .prayer-section {
    padding: 45px 0;
  }

  .prayer-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 18px;
  }

  .prayer-heading h2 {
    font-size: 28px;
  }

  .location-selector {
    width: 100%;
    align-items: stretch;
    flex-direction: column;
  }

  .location-selector select {
    width: 100%;
  }

  .prayer-list {
    grid-template-columns: repeat(2,1fr);
    gap: 10px;
  }

  .prayer-item {
    min-height: 120px;
  }

  .features-section {
    padding: 70px 0;
  }

  .section-heading {
    margin-bottom: 32px;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 13px;
  }

  .feature-card {
    min-height: auto;
    padding: 24px;
  }

  .feature-card p {
    min-height: auto;
  }

  .quote-section {
    padding: 70px 0;
  }

  .footer-content {
    flex-direction: column;
    text-align: center;
  }
}

@media(prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: .01ms !important;
  }
}

.feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gold);
}

.feature-icon svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}


.header {
  height: 72px;
  background: rgba(7, 20, 15, 0.72);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(30px) saturate(180%);
  -webkit-backdrop-filter: blur(30px) saturate(180%);
}

.nav-container {
  max-width: 1240px;
}

.logo {
  gap: 11px;
  font-size: 20px;
  letter-spacing: 1.8px;
  transition: opacity 0.25s ease;
}

.logo:hover {
  opacity: 0.8;
}

.logo-symbol {
  font-size: 29px;
  line-height: 1;
}

.navigation {
  gap: 30px;
}

.navigation a {
  position: relative;
  font-size: 12px;
  font-weight: 500;
  transition: color 0.25s ease;
}

.navigation a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -8px;
  height: 1px;
  background: var(--gold);
  transform: scaleX(0);
  transition: transform 0.25s ease;
}

.navigation a:hover {
  color: #fff;
}

.navigation a:hover::after {
  transform: scaleX(1);
}

.menu-toggle {
  width: 42px;
  height: 42px;
  border: 1px solid rgba(255,255,255,0.09);
  border-radius: 14px;
  background: rgba(255,255,255,0.045);
  transition: background 0.2s ease;
}

.menu-toggle:active {
  background: rgba(255,255,255,0.12);
}

@media (max-width: 650px) {
  .header {
    height: 66px;
  }

  .navigation {
    top: 66px;
    padding: 12px 5%;
    background: rgba(7, 20, 15, 0.94);
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }

  .navigation a {
    padding: 16px 4px;
    font-size: 13px;
  }

  .navigation a::after {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }
}

/* PRAYER TIMES — IOS GLASS DESIGN */

.prayer-section {
  padding: 58px 0;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(35, 100, 67, 0.13), transparent 65%),
    #081711;
}

.prayer-heading {
  align-items: center;
  margin-bottom: 32px;
}

.prayer-heading h2 {
  font-family: 'DM Sans', sans-serif;
  font-size: 29px;
  font-weight: 600;
  letter-spacing: -0.8px;
}

.location-selector select {
  min-width: 175px;
  min-height: 43px;
  padding: 0 14px;
  border-radius: 13px;
  background: rgba(255,255,255,0.055);
  border: 1px solid rgba(255,255,255,0.09);
  color: #f1f7f2;
  font-size: 12px;
  transition: border-color 0.25s, background 0.25s;
}

.location-selector select:hover,
.location-selector select:focus {
  border-color: rgba(201,164,92,0.5);
  background: rgba(255,255,255,0.08);
}

.prayer-list {
  gap: 12px;
}

.prayer-item {
  min-height: 145px;
  padding: 22px 12px;
  border-radius: 19px;
  background: rgba(255,255,255,0.035);
  border: 1px solid rgba(255,255,255,0.075);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.025);
  transition: transform 0.25s ease, background 0.25s ease,
    border-color 0.25s ease;
}

.prayer-item:hover {
  transform: translateY(-4px);
  background: rgba(255,255,255,0.065);
  border-color: rgba(201,164,92,0.3);
}

.prayer-icon {
  width: 23px;
  height: 23px;
  color: #c9a45c;
}

.prayer-name {
  color: #a9b9ae;
  font-size: 12px;
}

.prayer-item strong {
  font-family: 'DM Sans', sans-serif;
  font-size: 24px;
  font-weight: 600;
  letter-spacing: -0.5px;
}

.prayer-disclaimer {
  margin-top: 20px;
  color: #788d80;
  font-size: 10px;
}

@media (max-width: 650px) {
  .prayer-section {
    padding: 40px 0;
  }

  .prayer-heading {
    gap: 18px;
  }

  .prayer-heading h2 {
    font-size: 25px;
  }

  .prayer-list {
    gap: 10px;
  }

  .prayer-item {
    min-height: 125px;
    border-radius: 16px;
  }
}


/* ISLOMIY XIZMATLAR — PREMIUM GLASS */

.features-section {
  padding: 85px 0;
  background:
    radial-gradient(ellipse at 50% 0%, rgba(36, 91, 62, 0.10), transparent 65%),
    #080f0b;
}

.section-heading {
  margin-bottom: 42px;
}

.section-heading h2 {
  margin-top: 13px;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(29px, 4vw, 38px);
  font-weight: 600;
  letter-spacing: -1.2px;
}

.section-heading p {
  margin-top: 12px;
  font-size: 13px;
  color: #91a99a;
}

.features-grid {
  gap: 15px;
}

.feature-card {
  min-height: 220px;
  padding: 25px;
  border-radius: 20px;
  background: rgba(255,255,255,0.035);
  border: 1px solid rgba(255,255,255,0.075);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.025);
  transition: transform 0.28s ease,
              background 0.28s ease,
              border-color 0.28s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  background: rgba(255,255,255,0.065);
  border-color: rgba(201,164,92,0.3);
}

.feature-icon {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  color: #c9a45c;
  background: rgba(201,164,92,0.07);
  border: 1px solid rgba(201,164,92,0.16);
}

.feature-icon svg {
  width: 21px;
  height: 21px;
  stroke-width: 1.6;
}

.feature-card h3 {
  margin-top: 20px;
  font-family: 'DM Sans', sans-serif;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.3px;
}

.feature-card p {
  margin-top: 8px;
  color: #91a99a;
  font-size: 12px;
  line-height: 1.7;
}

.feature-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 17px;
  color: #c9a45c;
  font-size: 11px;
  font-weight: 500;
}

.feature-link svg {
  transition: transform 0.2s ease;
}

.feature-card:hover .feature-link svg {
  transform: translate(3px, -3px);
}

@media (max-width: 650px) {
  .features-section {
    padding: 60px 0;
  }

  .features-grid {
    grid-template-columns: 1fr;
    gap: 11px;
  }

  .feature-card {
    min-height: 0;
    padding: 21px;
    border-radius: 17px;
  }

  .feature-card h3 {
    font-size: 16px;
  }
}


/* DAILY REMINDER */

.quote-section {
  padding: 65px 0;
  text-align: left;
  background:
    radial-gradient(ellipse at 15% 50%, rgba(35, 91, 65, 0.13), transparent 65%),
    #0a1711;
  border-top: 1px solid rgba(255,255,255,0.06);
}

.quote-content {
  max-width: 1180px;
  padding: 28px 32px;
  border: 1px solid rgba(255,255,255,0.075);
  border-radius: 22px;
  background: rgba(255,255,255,0.035);
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
}

.quote-content h2 {
  margin-top: 15px;
  font-family: 'DM Sans', sans-serif;
  font-size: clamp(23px, 3vw, 31px);
  font-weight: 600;
  letter-spacing: -0.8px;
}

.quote-content p {
  margin-top: 12px;
  color: #91a99a;
  font-size: 13px;
  line-height: 1.8;
}

/* FOOTER */

.footer {
  padding: 27px 0;
  background: #060d09;
  border-top: 1px solid rgba(255,255,255,0.07);
}

.footer-content {
  min-height: 48px;
}

.footer-logo {
  font-family: 'DM Sans', sans-serif;
  font-size: 17px;
  letter-spacing: 1.5px;
}

.footer-logo .logo-symbol {
  font-size: 27px;
}

.footer-content > p,
.copyright {
  color: #829488;
  font-size: 11px;
}

@media (max-width: 650px) {
  .quote-section {
    padding: 45px 0;
  }

  .quote-content {
    padding: 23px 20px;
    border-radius: 18px;
  }

  .quote-content h2 {
    font-size: 23px;
    line-height: 1.4;
  }

  .quote-content p {
    font-size: 12px;
  }

  .footer {
    padding: 30px 0;
  }

  .footer-content {
    gap: 13px;
  }
}

.logo {
  color: #c9a45c !important;
}


/* QUR'ON QORILARI */

/* QUR'ON QORILARI */

.reciters-section {
  padding: 80px 0;
  background:
    radial-gradient(
      ellipse at 50% 0%,
      rgba(36,91,62,.12),
      transparent 65%
    ),
    #071c16;
}

.reciters-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}

.reciter-card {
  min-width: 0;
  padding: 13px;
  text-align: left;
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 19px;
  background: rgba(255,255,255,.035);
  transition: .25s ease;
}

.reciter-card:hover {
  transform: translateY(-5px);
  border-color: rgba(201,164,92,.4);
  background: rgba(255,255,255,.065);
}

.reciter-image {
  position: relative;
  height: 205px;
  overflow: hidden;
  border-radius: 13px;
  background: #10271e;
}

.reciter-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center 25%;
  transition: transform .35s ease;
}

.reciter-card:hover .reciter-image img {
  transform: scale(1.05);
}

.reciter-image-overlay {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #fff;
  background: rgba(0,0,0,.35);
  opacity: 0;
  transition: opacity .25s ease;
}

.reciter-card:hover .reciter-image-overlay {
  opacity: 1;
}

.reciter-card h3 {
  min-height: 45px;
  margin-top: 17px;
  color: #f1f7f2;
  font-size: 14px;
  line-height: 1.5;
}

.reciter-card > span {
  display: block;
  margin-top: 5px;
  color: #91a99a;
  font-size: 11px;
}

.reciter-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 17px;
  padding-top: 12px;
  color: #c9a45c;
  border-top: 1px solid rgba(255,255,255,.07);
  font-size: 11px;
}

@media(max-width: 850px) {
  .reciters-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media(max-width: 500px) {
  .reciters-section {
    padding: 60px 0;
  }

  .reciters-grid {
    gap: 12px;
  }

  .reciter-image {
    height: 170px;
  }

  .reciter-card {
    padding: 10px;
  }

  .reciter-card h3 {
    font-size: 12px;
  }
}

/* KEYINGI NAMOZ HISOBLAGICHI */

.next-prayer-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 20px;
  padding: 25px 30px;
  overflow: hidden;
  border: 1px solid rgba(201,164,92,.25);
  border-radius: 20px;
  background:
    radial-gradient(
      circle at 90% 50%,
      rgba(201,164,92,.12),
      transparent 40%
    ),
    linear-gradient(120deg, #102c20, #0b2118);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.04);
}

.next-prayer-label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--gold);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2px;
}

.next-prayer-info h3 {
  margin-top: 12px;
  color: var(--white);
  font-family: 'DM Sans', sans-serif;
  font-size: 25px;
  font-weight: 600;
}

.next-prayer-info p {
  margin-top: 7px;
  color: var(--muted);
  font-size: 12px;
}

.countdown-display {
  display: flex;
  align-items: center;
  gap: 12px;
}

.countdown-unit {
  min-width: 76px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
}

.countdown-unit strong {
  color: var(--gold);
  font-family: 'DM Sans', sans-serif;
  font-size: 35px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: 1px;
}

.countdown-unit span {
  color: #91a99a;
  font-size: 9px;
  letter-spacing: 1.5px;
}

.countdown-separator {
  margin-top: -15px;
  color: rgba(201,164,92,.6);
  font-size: 27px;
}

@media (max-width: 650px) {
  .next-prayer-card {
    align-items: flex-start;
    flex-direction: column;
    gap: 22px;
    padding: 22px 18px;
  }

  .next-prayer-info h3 {
    font-size: 22px;
  }

  .countdown-display {
    width: 100%;
    justify-content: space-between;
    gap: 5px;
  }

  .countdown-unit {
    min-width: 0;
    flex: 1;
  }

  .countdown-unit strong {
    font-size: 30px;
  }

  .countdown-unit span {
    font-size: 8px;
  }

  .countdown-separator {
    font-size: 22px;
  }
}

.notification-toggle {
  margin-top: 15px;
  padding: 10px 16px;
  border: 1px solid rgba(201, 164, 92, 0.45);
  border-radius: 10px;
  background: rgba(201, 164, 92, 0.1);
  color: var(--gold);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: .25s;
}

.notification-toggle:hover {
  background: rgba(201, 164, 92, 0.2);
}

.notification-status {
  margin-top: 8px;
  color: var(--muted);
  font-size: 11px;
}

.location-selector {
  margin-bottom: 24px;
}

.next-prayer-info {
  margin-top: 12px;
}


/* =================================
   AL HIDOYA — MOBILE RESPONSIVE
================================= */

@media (max-width: 650px) {

  /* Umumiy joylashuv */
  .container {
    width: 92%;
  }

  /* ISLOMIY XIZMATLAR — 2 TADAN */
  .features-section {
    padding: 48px 0;
  }

  .section-heading {
    margin-bottom: 27px;
  }

  .section-heading h2 {
    font-size: 27px;
  }

  .section-heading p {
    font-size: 11px;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .feature-card {
    min-width: 0;
    min-height: 170px;
    padding: 15px 13px;
    border-radius: 15px;
  }

  .feature-icon {
    width: 37px;
    height: 37px;
    border-radius: 11px;
  }

  .feature-icon svg {
    width: 19px;
    height: 19px;
  }

  .feature-card h3 {
    margin-top: 13px;
    font-size: 13px;
    line-height: 1.4;
  }

  .feature-card p {
    min-height: 35px;
    margin-top: 7px;
    font-size: 10px;
    line-height: 1.5;
  }

  .feature-link {
    margin-top: 10px;
    font-size: 10px;
  }

  /* QORILAR — GORIZONTAL SURISH */
  .reciters-section {
    padding: 48px 0;
  }

  .reciters-grid {
    display: flex;
    gap: 13px;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 5px 2px 16px;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }

  .reciter-card {
    flex: 0 0 72%;
    min-width: 0;
    scroll-snap-align: start;
    padding: 11px;
    border-radius: 16px;
  }

  .reciter-image {
    height: 190px;
  }

  .reciter-card h3 {
    min-height: 38px;
    font-size: 13px;
  }

  .reciter-link {
    font-size: 10px;
  }

  .reciters-grid::-webkit-scrollbar {
    height: 4px;
  }

  .reciters-grid::-webkit-scrollbar-thumb {
    background: rgba(201,164,92,.55);
    border-radius: 10px;
  }

  /* MOBIL PASTKI DOIMIY MENYU */
  .menu-toggle {
    display: none !important;
  }

  .navigation,
  .navigation.nav-open {
    display: flex !important;
    position: fixed !important;
    top: auto !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    height: auto;
    padding: 10px 5px calc(10px + env(safe-area-inset-bottom)) !important;
    flex-direction: row !important;
    align-items: center;
    justify-content: flex-start;
    gap: 0;
    overflow-x: auto;
    overflow-y: hidden;
    background: rgba(7,28,22,.97);
    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);
    border-top: 1px solid rgba(201,164,92,.25);
    border-bottom: none;
    z-index: 9999;
    scrollbar-width: none;
  }

  .navigation::-webkit-scrollbar {
    display: none;
  }

  .navigation a {
    flex: 0 0 auto;
    min-width: 75px;
    padding: 9px 7px !important;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    white-space: nowrap;
    font-size: 9px !important;
    border: none !important;
  }

  .navigation a:has(svg) {
    min-width: 48px;
  }

  .navigation a::after {
    display: none;
  }

  /* Pastki menyu kontentni yopmasin */
  .site-wrapper {
    padding-bottom: 75px;
  }

  html {
    scroll-padding-top: 75px;
    scroll-padding-bottom: 85px;
  }

}

/* Juda kichik telefonlar */
@media (max-width: 380px) {
  .feature-card {
    padding: 13px 10px;
  }

  .feature-card h3 {
    font-size: 12px;
  }

  .reciter-card {
    flex-basis: 82%;
  }

  .reciter-image {
    height: 175px;
  }
}

@media (max-width: 650px) {
  .header {
    position: static !important;
  }

  .nav-container {
    position: static !important;
  }

  .navigation,
  .navigation.nav-open {
    position: fixed !important;
    top: auto !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    width: 100% !important;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    justify-content: flex-start !important;
    overflow-x: auto !important;
    z-index: 99999 !important;
  }

  .menu-toggle {
    display: none !important;
  }

  .site-wrapper {
    padding-bottom: 85px !important;
  }
}

@media (max-width: 650px) {
  .header,
  .nav-container,
  .site-wrapper {
    transform: none !important;
    filter: none !important;
    perspective: none !important;
    contain: none !important;
  }

  .navigation,
  .navigation.nav-open {
    position: fixed !important;
    top: unset !important;
    bottom: 0 !important;
    left: 0 !important;
    right: 0 !important;
    width: 100vw !important;
    margin: 0 !important;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    z-index: 2147483647 !important;
  }

  .menu-toggle {
    display: none !important;
  }
}


/* MOBIL PASTKI NAVIGATSIYA */

@media (max-width: 650px) {
  .header {
    position: relative !important;
    top: auto !important;
    height: 66px;
  }

  .menu-toggle {
    display: none !important;
  }

  .navigation,
  .navigation.nav-open {
    position: fixed !important;
    inset: auto 0 0 0 !important;
    width: 100% !important;
    min-height: 64px;
    display: flex !important;
    flex-direction: row !important;
    flex-wrap: nowrap !important;
    justify-content: flex-start !important;
    align-items: center !important;
    gap: 0 !important;
    padding: 8px 5px calc(8px + env(safe-area-inset-bottom)) !important;
    overflow-x: auto !important;
    overflow-y: hidden !important;
    background: #071c16 !important;
    border-top: 1px solid rgba(201,164,92,.35);
    border-bottom: none !important;
    z-index: 999999 !important;
    scrollbar-width: none;
  }

  .navigation::-webkit-scrollbar {
    display: none;
  }

  .navigation a {
    flex: 0 0 auto !important;
    min-width: 75px;
    padding: 10px 7px !important;
    text-align: center;
    white-space: nowrap;
    font-size: 9px !important;
    border: none !important;
  }

  .navigation a::after {
    display: none !important;
  }

  .site-wrapper {
    padding-bottom: 80px !important;
  }
}

@media (max-width: 650px) {
  .header .navigation {
    display: none !important;
  }

  .menu-toggle {
    display: none !important;
  }

  .mobile-bottom-nav {
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100% !important;
    min-height: 65px;
    padding: 8px 4px calc(8px + env(safe-area-inset-bottom));
    display: flex !important;
    flex-direction: row !important;
    justify-content: space-around !important;
    align-items: center !important;
    gap: 2px;
    background: #071c16 !important;
    border-top: 1px solid rgba(201, 164, 92, 0.4);
    z-index: 2147483647 !important;
    overflow-x: auto;
    overflow-y: hidden;
  }

  .mobile-bottom-nav a {
    flex: 1 0 auto;
    min-width: 48px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    color: #c9a45c;
    text-decoration: none;
    font-size: 9px;
    white-space: nowrap;
  }

  .mobile-bottom-nav a.router-link-active {
    color: #fff;
  }

  body {
    padding-bottom: 85px !important;
  }
}

/* AL HIDOYA — PREMIUM MOBILE NAVIGATION */

.mobile-bottom-nav {
  display: none;
}

@media (max-width: 650px) {
  .header .navigation,
  .menu-toggle {
    display: none !important;
  }

  body {
    padding-bottom: 90px !important;
  }

  .mobile-bottom-nav {
    position: fixed !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;

    width: 100% !important;
    min-height: 72px;

    display: flex !important;
    align-items: center;
    justify-content: space-around;

    padding: 9px 5px calc(9px + env(safe-area-inset-bottom));

    background: rgba(7, 28, 22, 0.96);
    backdrop-filter: blur(25px);
    -webkit-backdrop-filter: blur(25px);

    border-top: 1px solid rgba(201, 164, 92, 0.25);

    box-shadow: 0 -8px 30px rgba(0, 0, 0, 0.22);

    z-index: 2147483647 !important;
  }

  .mobile-bottom-nav a {
    position: relative;
    flex: 1;
    min-width: 0;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    padding: 5px 1px;

    color: #91a99a;
    text-decoration: none;

    font-size: 9px;
    font-weight: 500;
    white-space: nowrap;

    transition: color .25s ease;
  }

  .mobile-bottom-nav a svg {
    width: 21px;
    height: 21px;
    flex-shrink: 0;
    transition: transform .25s ease;
  }

  .mobile-bottom-nav a.router-link-active,
  .mobile-bottom-nav a:active {
    color: #c9a45c;
  }
}

/* DESKTOP MENU */
@media (min-width: 651px) {
  .navigation {
    display: flex !important;
    flex-direction: row;
    align-items: center;
    gap: 30px;
  }

  .navigation a {
    display: inline-flex !important;
    color: #b3c7b9;
    font-size: 13px;
    font-weight: 500;
  }

  .navigation a svg {
    display: none !important;
  }

  .menu-toggle {
    display: none !important;
  }
}

/* MOBILE FOOTER — SAHIFA ENG PASTIDA */

@media (max-width: 650px) {
  .site-wrapper {
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    padding-bottom: 0 !important;
  }

  .site-wrapper > main {
    flex: 1 0 auto;
  }

  .site-wrapper > .footer {
    flex-shrink: 0;
    margin-top: auto;
    padding-bottom: 25px;
  }

  .footer-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 13px;
  }

  body {
    padding-bottom: 90px !important;
  }
}

@media (max-width: 650px) {
  .site-wrapper > .footer {
    padding-bottom: 5px !important;
    margin-bottom: -15px !important;
  }
}

/* AL HIDOYA SVG LOGO */

.logo {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: #c9a45c !important;
}

.logo-symbol {
  width: 36px;
  height: 36px;
  display: block;
  flex-shrink: 0;
  color: #c9a45c;
}

.logo strong {
  color: #c9a45c;
}

.footer-logo .logo-symbol {
  width: 32px;
  height: 32px;
}

@media (max-width: 650px) {
  .logo-symbol {
    width: 33px;
    height: 33px;
  }
}

/* AL HIDOYA ORIGINAL LOGO */
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #f5f0df !important;
  text-decoration: none;
}

.logo-symbol {
  font-family: "Amiri", serif;
  font-size: 39px;
  line-height: 1;
  color: #c9a45c;
  flex-shrink: 0;
}

.logo strong {
  color: #c9a45c;
  font-weight: 600;
}

.footer-logo .logo-symbol {
  font-size: 34px;
}

@media (max-width: 650px) {
  .logo-symbol {
    font-size: 34px;
  }
}
</style>