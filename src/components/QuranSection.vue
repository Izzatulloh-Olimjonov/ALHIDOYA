<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'


const route = useRoute()

const reciters = {
  abdulbasit: {
  name: 'Shayx Abdulbasit Abdussamad',
  edition: 'ar.abdulbasitmujawwad',
  bitrate: 128
},
  afasy: {
    name: 'Shayx Mishari Rashid Al-Afasy',
    edition: 'ar.alafasy',
    bitrate: 128
  },
  sudais: {
  name: 'Shayx Abdurahmon Sudays',
  edition: 'mp3quran-sudais',
  bitrate: 0
},
ayyub: {
  name: 'Shayx Muhammad Ayyub',
  edition: null,
  bitrate: 0
},
  shuraim: {
  name: 'Shayx Saud Al-Shuraim',
  edition: null,
  bitrate: 0
},
  maher: {
  name: 'Shayx Maher Al-Muaiqly',
  edition: null
},
luhaidan: {
  name: 'Shayx Muhammad Luhaidan',
  edition: null
},
yasser: {
  name: 'Shayx Yasser Al-Dosari',
  edition: null
},
ahmad: {
  name: 'Shayx Ahmad bin Talib',
  edition: null
},
nasser: {
  name: 'Shayx Nasser Al-Qatami',
  edition: null
},
khalid: {
  name: 'Shayx Xolid bin Jalil',
  edition: null
},
badr: {
  name: 'Shayx Badr Al-Turki',
  edition: null
}
}

// Reaktiv o‘zgaruvchilar
const surahs = ref([])
const selectedSurah = ref(null)
const ayahs = ref([])
const translations = ref([])
const readingMode = ref(
  localStorage.getItem('alHidoyaQuranMode') || 'both'
)
function setReadingMode(mode) {
  readingMode.value = mode
  localStorage.setItem('alHidoyaQuranMode', mode)
}
const translationAudios = ref([])
const search = ref('')
const loading = ref(false)
const loadingSurahs = ref(true)
const error = ref('')
const filteredSurahs = ref([])

// Profil orqali saqlangan qori
const savedReciterId = ref('')

const reciterNames = {
  'abdulbasit abdussamad': 'abdulbasit',
  'mishari rashid alafasy': 'afasy',
  'abdurahmon as sudays': 'sudais',
  'saud ash shuraym': 'shuraim',
  'maher al muaiqly': 'maher'
}

function normalizeReciterName(name) {
  return String(name || '')
    .toLowerCase()
    .replace(/[ʻʼ'`‘’–-]/g, ' ')
    .replace(/\\s+/g, ' ')
    .trim()
}

const selectedReciterId = computed(() => {
  const routeQari = String(route.query.qari || '')

  if (reciters[routeQari]) {
    return routeQari
  }

  return savedReciterId.value || 'afasy'
})

const selectedReciter = computed(() =>
  reciters[selectedReciterId.value] || reciters.afasy
)


const audioUrl = computed(() => {
  const surah = selectedSurah.value
  const qari = selectedReciterId.value
  const surahNumber = surah
    ? String(surah.number).padStart(3, '0')
    : ''

  if (!surahNumber) return ''

  const audioSources = {
    sudais: `https://server11.mp3quran.net/sds/${surahNumber}.mp3`,
    ayyub: `https://server10.mp3quran.net/ayyub/${surahNumber}.mp3`,
    shuraim: `https://server7.mp3quran.net/shur/${surahNumber}.mp3`,
    maher: `https://server12.mp3quran.net/maher/${surahNumber}.mp3`,
    luhaidan: `https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/${surahNumber}.mp3`,
    yasser: `https://server11.mp3quran.net/yasser/${surahNumber}.mp3`,
    ahmad: `https://cdn.mp3quran.net/download/audio/ahmad-humaid/r1/${surahNumber}.mp3`,
    nasser: `https://server6.mp3quran.net/qtm/${surahNumber}.mp3`,
    khalid: `https://cdn.mp3quran.net/audio/khalid-jalil/r1/${surahNumber}.mp3`,
    badr: `https://server10.mp3quran.net/bader/Rewayat-Hafs-A-n-Assem/${surahNumber}.mp3`,
  }

  if (audioSources[qari]) return audioSources[qari]

  const qori = selectedReciter.value

  if (!qori?.edition) return ''

  return `https://cdn.islamic.network/quran/audio-surah/${qori.bitrate}/${qori.edition}/${surah.number}.mp3`
})

// Maxsus Qur'on audio pleyeri
const audioPlayer = ref(null)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const volume = ref(0.8)
const playbackRate = ref(1)

function togglePlayback() {
  const audio = audioPlayer.value
  if (!audio) return

  if (audio.paused) {
    audio.play().catch(err => {
      console.error('Audio ijro etilmadi:', err)
    })
  } else {
    audio.pause()
  }
}

function syncAudioState() {
  const audio = audioPlayer.value
  if (!audio) return

  currentTime.value = audio.currentTime || 0
  duration.value = Number.isFinite(audio.duration)
    ? audio.duration
    : 0

  isPlaying.value = !audio.paused
}

function seekAudio(event) {
  const audio = audioPlayer.value
  if (!audio) return

  audio.currentTime = Number(event.target.value)
  currentTime.value = audio.currentTime
}

function changeVolume(event) {
  const audio = audioPlayer.value
  volume.value = Number(event.target.value)

  if (audio) {
    audio.volume = volume.value
  }
}

function changeSpeed(event) {
  const audio = audioPlayer.value
  playbackRate.value = Number(event.target.value)

  if (audio) {
    audio.playbackRate = playbackRate.value
  }
}

function initializeAudio() {
  const audio = audioPlayer.value
  if (!audio) return

  audio.volume = volume.value
  audio.playbackRate = playbackRate.value
  syncAudioState()
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00'
  }

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

function changeSurah(direction) {
  const currentIndex = surahs.value.findIndex(
    surah => surah.number === selectedSurah.value?.number
  )

  const nextIndex = currentIndex + direction

  if (nextIndex < 0 || nextIndex >= surahs.value.length) {
    return
  }

  selectSurah(surahs.value[nextIndex])
}

async function loadSurahs() {
  try {
    const response = await fetch(
      'https://api.alquran.cloud/v1/surah'
    )

    if (!response.ok) {
      throw new Error('Suralar yuklanmadi')
    }

    const result = await response.json()

    surahs.value = result.data
    filteredSurahs.value = result.data

    if (result.data.length) {
      await selectSurah(result.data[0])
    }
  } catch (err) {
    error.value = 'Qur’on ma’lumotlarini yuklashda xatolik yuz berdi.'
    console.error('Suralarni yuklash xatosi:', err)
  } finally {
    loadingSurahs.value = false
  }
}

async function selectSurah(surah) {
  if (!surah) return

isPlaying.value = false
currentTime.value = 0
duration.value = 0

selectedSurah.value = surah
  loading.value = true
  error.value = ''

  ayahs.value = []
  translations.value = []
  translationAudios.value = []

  try {
    // Arabcha Qur'on va o'zbekcha tarjima
    const response = await fetch(
      `https://api.alquran.cloud/v1/surah/${surah.number}/editions/quran-uthmani,uz.sodik`
    )

    if (!response.ok) {
      throw new Error('Qur’on matni yuklanmadi')
    }

    const result = await response.json()

    ayahs.value = result.data[0].ayahs
    translations.value = result.data[1].ayahs

    // O'zbekcha tarjima audiosini alohida yuklash
    try {
      const audioResponse = await fetch(
        `https://api.alquran.cloud/v1/surah/${surah.number}/uz.sodik-voice`
      )

      if (audioResponse.ok) {
        const audioResult = await audioResponse.json()

        translationAudios.value =
          audioResult.data?.ayahs || []
      } else {
        console.warn('Tarjima audiosi hozircha mavjud emas.')
      }
    } catch (audioError) {
      console.warn('Tarjima audiosi yuklanmadi:', audioError)
    }

  } catch (err) {
    error.value = 'Sura oyatlarini yuklashda xatolik yuz berdi.'
    console.error('Qur’on yuklash xatosi:', err)
  } finally {
    loading.value = false
  }
}

// Sura qidirish
function filterSurahs() {
  const query = search.value.trim().toLowerCase()

  filteredSurahs.value = surahs.value.filter(surah =>
    surah.name.includes(query) ||
    surah.englishName.toLowerCase().includes(query) ||
    String(surah.number).includes(query)
  )
}

onMounted(() => {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem('alHidoyaProfile') || '{}'
    )

    const savedReciter = savedProfile.reciter || ''

    if (reciters[savedReciter]) {
      savedReciterId.value = savedReciter
    } else {
      savedReciterId.value = 'afasy'
    }

    console.log('Akkauntdan yuklangan qori:', savedReciterId.value)
  } catch (error) {
    console.error('Qori yuklashda xatolik:', error)
    savedReciterId.value = 'afasy'
  }

  loadSurahs()
})
console.log('QURAN SCRIPT ISHLADI')

console.log('Tanlangan qori:', selectedReciter.value)

console.log('Audio URL:', audioUrl.value)
</script>
<template>
  <section id="quran" class="quran-section">
    <div class="quran-heading">
      <span class="quran-eyebrow">AL HIDOYA · QUR’ONI KARIM</span>
      <h2>Qur’oni Karim</h2>
      <p>Allohning kalomini o‘qing va tinglang</p>
    </div>

    <RouterLink to="/" class="quran-back">
  <span>←</span>
  <span>Orqaga</span>
</RouterLink>

    <div class="quran-layout">
      <aside class="surah-panel">
        <div class="surah-panel-heading">
          <h3>Suralar</h3>
          <span>{{ surahs.length }} ta</span>
        </div>

        <input
          v-model="search"
          @input="filterSurahs"
          class="surah-search"
          placeholder="Sura qidirish..."
        />

        <div v-if="loadingSurahs" class="quran-message">
          Suralar yuklanmoqda...
        </div>

        <button
          v-for="surah in filteredSurahs"
          :key="surah.number"
          class="surah-item"
          :class="{ active: selectedSurah?.number === surah.number }"
          @click="selectSurah(surah)"
        >
          <span class="surah-number">{{ surah.number }}</span>

          <span class="surah-info">
            <strong>{{ surah.englishName }}</strong>
            <small>{{ surah.numberOfAyahs }} oyat</small>
          </span>

          <span class="surah-arabic">{{ surah.name }}</span>
        </button>
      </aside>

      <main class="quran-reader">
        <div v-if="selectedSurah" class="reciter-audio">

  <div class="reciter-audio-info">
    <div>
      <span class="quran-eyebrow">AL HIDOYA · QUR’ON TILOVATI</span>
      <h3>{{ selectedSurah.englishName }}</h3>
      <p>{{ selectedReciter.name }}</p>
    </div>

  </div>

  <audio
    v-if="audioUrl"
    :key="audioUrl"
    ref="audioPlayer"
    :src="audioUrl"
    preload="metadata"
    @loadedmetadata="initializeAudio"
    @timeupdate="syncAudioState"
    @play="syncAudioState"
    @pause="syncAudioState"
    @ended="syncAudioState"
  ></audio>

  <div v-if="audioUrl" class="custom-audio-player">

    <div class="audio-time">
      <span>{{ formatTime(currentTime) }}</span>
      <span>{{ formatTime(duration) }}</span>
    </div>

    <input
      class="audio-progress"
      type="range"
      min="0"
      :max="duration || 0"
      step="0.1"
      :value="currentTime"
      :style="{ '--audio-progress': duration ? `${(currentTime / duration) * 100}%` : '0%' }"
      @input="seekAudio"
    />

    <div class="audio-controls">

      <button
        class="audio-skip"
        :disabled="selectedSurah.number <= 1"
        aria-label="Oldingi sura"
        @click="changeSurah(-1)"
      >
        |◀
      </button>

      <button
        class="audio-play"
        :aria-label="isPlaying ? 'Pauza' : 'Tinglash'"
        @click="togglePlayback"
      >
        <span v-if="isPlaying">Ⅱ</span>
        <span v-else>▶</span>
      </button>

      <button
        class="audio-skip"
        :disabled="selectedSurah.number >= surahs.length"
        aria-label="Keyingi sura"
        @click="changeSurah(1)"
      >
        ▶|
      </button>

      <div class="audio-volume">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          :value="volume"
          @input="changeVolume"
        />
      </div>

      <select
        class="audio-speed"
        :value="playbackRate"
        aria-label="Ijro tezligi"
        @change="changeSpeed"
      >
        <option value="0.75">0.75×</option>
        <option value="1">1×</option>
        <option value="1.25">1.25×</option>
        <option value="1.5">1.5×</option>
      </select>

    </div>
  </div>

  <p v-else class="reciter-audio-error">
    Bu qori uchun audio manbasi hali ulanmagan.
  </p>

  <div class="reading-mode">
    <button
      :class="{ active: readingMode === 'both' }"
      @click="setReadingMode('both')"
    >
      Asl + tarjima
    </button>

    <button
      :class="{ active: readingMode === 'arabic' }"
      @click="setReadingMode('arabic')"
    >
      Faqat Qur’on
    </button>

    <button
      :class="{ active: readingMode === 'translation' }"
      @click="setReadingMode('translation')"
    >
      Faqat tarjima
    </button>
  </div>

</div>
        <div v-if="loading" class="quran-message">
          Oyatlar yuklanmoqda...
        </div>

        <div v-else-if="error" class="quran-error">
          {{ error }}
        </div>

        <div v-else class="ayah-list">
          <article
            v-for="(ayah, index) in ayahs"
            :key="ayah.number"
            class="ayah-card"
          >
            <div class="ayah-top">
              <span class="ayah-number">{{ ayah.numberInSurah }}</span>
              <span class="ayah-label">OYAT</span>
            </div>

            <p
  v-if="readingMode !== 'translation'"
  class="ayah-arabic"
  dir="rtl"
>
  {{ ayah.text }}
</p>

<p
  v-if="readingMode !== 'arabic'"
  class="ayah-translation"
>
  {{ translations[index]?.text }}
</p>

<audio
  v-if="readingMode !== 'arabic' && translationAudios[index]?.audio"
  class="translation-audio"
  controls
  preload="none"
  :src="translationAudios[index].audio"
></audio>
          </article>
        </div>

        <div v-if="!loading && !error && !selectedSurah" class="quran-message">
          O‘qish uchun surani tanlang.
        </div>
      </main>
    </div>

    <p class="quran-source">
      Arabcha matn va tarjima: Al Quran Cloud ·
      Tarjimon: Muhammad Sodiq Muhammad Yusuf.
    </p>
  </section>
</template>

<style scoped>
.quran-section {
  padding: 90px 5%;
  color: #f4f1e8;
}

.quran-heading {
  text-align: center;
  margin-bottom: 42px;
}

.quran-eyebrow {
  color: #c9a45c;
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 700;
}

.quran-heading h2 {
  font-size: clamp(30px, 4vw, 44px);
  margin: 12px 0;
  color: #f4f1e8;
}

.quran-heading p,
.reader-heading p {
  color: #9ba99e;
}

.quran-layout {
  display: grid;
  grid-template-columns: minmax(260px, 340px) 1fr;
  gap: 22px;
  max-width: 1400px;
  margin: auto;
  align-items: start;
}

.surah-panel,
.quran-reader {
  background: rgba(255,255,255,0.035);
  border: 1px solid rgba(201,164,92,0.16);
  border-radius: 22px;
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
}

.surah-panel {
  padding: 18px;
  max-height: 720px;
  overflow-y: auto;
}

.surah-panel-heading,
.reader-heading,
.ayah-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.surah-panel-heading {
  margin-bottom: 16px;
}

.surah-panel-heading h3 {
  margin: 0;
}

.surah-panel-heading span,
.surah-info small {
  color: #9ba99e;
  font-size: 12px;
}

.surah-search {
  width: 100%;
  padding: 13px 15px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.09);
  background: rgba(255,255,255,0.045);
  color: white;
  outline: none;
  margin-bottom: 14px;
  box-sizing: border-box;
}

.surah-search:focus {
  border-color: #c9a45c;
}

.surah-item {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 12px;
  padding: 12px 9px;
  border: 0;
  border-bottom: 1px solid rgba(255,255,255,0.055);
  background: transparent;
  color: #f4f1e8;
  text-align: left;
  cursor: pointer;
  border-radius: 10px;
}

.surah-item:hover,
.surah-item.active {
  background: rgba(201,164,92,0.12);
}

.surah-number,
.ayah-number {
  display: grid;
  place-items: center;
  min-width: 32px;
  height: 32px;
  border: 1px solid rgba(201,164,92,0.3);
  border-radius: 10px;
  color: #c9a45c;
  font-size: 12px;
}

.surah-info {
  display: grid;
  gap: 4px;
  flex: 1;
}

.surah-info strong {
  font-size: 13px;
}

.surah-arabic {
  font-family: serif;
  font-size: 19px;
}

.quran-reader {
  padding: 26px;
  min-height: 400px;
}

.reader-heading {
  padding-bottom: 22px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.reader-heading h3 {
  font-size: 26px;
  margin: 8px 0;
}

.reader-arabic-name {
  color: #c9a45c;
  font-family: serif;
  font-size: 27px;
}

.quran-audio {
  width: 100%;
  margin: 22px 0;
  height: 42px;
}

.ayah-card {
  padding: 24px 8px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.ayah-top {
  justify-content: flex-start;
}

.ayah-label {
  color: #9ba99e;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.ayah-arabic {
  font-family: "Amiri", "Noto Naskh Arabic", serif;
  font-size: clamp(25px, 3vw, 34px);
  line-height: 2.1;
  text-align: right;
  color: #f4f1e8;
  margin: 20px 0;
}

.ayah-translation {
  color: #c1c9c0;
  line-height: 1.9;
  font-size: 15px;
}

.quran-message,
.quran-error {
  padding: 28px 10px;
  color: #9ba99e;
  text-align: center;
}

.quran-error {
  color: #e4a19a;
}

.quran-source {
  text-align: center;
  color: #78877c;
  font-size: 11px;
  margin-top: 24px;
}

@media (max-width: 850px) {
  .quran-layout {
    grid-template-columns: 1fr;
  }

  .surah-panel {
    max-height: 360px;
  }

  .quran-reader {
    padding: 18px;
  }
}

@media (max-width: 480px) {
  .quran-section {
    padding: 65px 4%;
  }

  .reader-arabic-name {
    font-size: 21px;
  }

  .ayah-arabic {
    font-size: 27px;
  }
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

.reciter-audio {
  margin: 22px 0;
  padding: 17px;
  border: 1px solid rgba(201,164,92,.2);
  border-radius: 15px;
  background: rgba(201,164,92,.045);
}

.reciter-audio-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.reciter-audio-info strong {
  color: #f4f1e8;
  font-size: 14px;
}

.reciter-audio .quran-audio {
  margin-bottom: 0;
}

.reciter-audio {
  margin: 22px 0;
  padding: 17px;
  border: 1px solid rgba(201,164,92,.2);
  border-radius: 15px;
  background: rgba(201,164,92,.045);
}

.reciter-audio-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
}

.reciter-audio-info strong {
  color: #f4f1e8;
  font-size: 14px;
}

.reciter-audio .quran-audio {
  width: 100%;
  margin-bottom: 0;
}

.reciter-audio-error {
  color: #d6b979;
  font-size: 12px;
}

.reading-mode {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin: 10px 0 22px;
  padding: 7px;
  border: 1px solid rgba(201,164,92,.18);
  border-radius: 14px;
  background: rgba(255,255,255,.025);
}

.reading-mode button {
  flex: 1;
  min-width: 110px;
  padding: 11px 13px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  color: #aeb9af;
  font-size: 12px;
  cursor: pointer;
  transition: .25s ease;
}

.reading-mode button:hover {
  color: #f4f1e8;
  background: rgba(201,164,92,.08);
}

.reading-mode button.active {
  color: #071c16;
  background: #c9a45c;
  font-weight: 700;
}

.ayah-translation {
  padding: 0 5px;
}

.translation-audio {
  display: block;
  width: 100%;
  max-width: 380px;
  height: 38px;
  margin: 14px 0 5px auto;
}

/* AL HIDOYA — maxsus Qur'on audio pleyeri */

.reciter-audio {
  margin: 22px 0 28px;
  padding: 22px;
  border: 1px solid rgba(201, 164, 92, .25);
  border-radius: 20px;
  background:
    radial-gradient(ellipse at top right, rgba(201,164,92,.10), transparent 55%),
    linear-gradient(145deg, rgba(16, 39, 29, .96), rgba(8, 19, 14, .98));
  box-shadow: 0 12px 35px rgba(0,0,0,.16);
}

.reciter-audio-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 22px;
}

.reciter-audio-info h3 {
  margin: 9px 0 5px;
  color: #f4f1e8;
  font-size: 22px;
}

.reciter-audio-info p {
  margin: 0;
  color: #aeb9af;
  font-size: 13px;
}

.audio-note {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border: 1px solid rgba(201,164,92,.35);
  border-radius: 16px;
  color: #c9a45c;
  background: rgba(201,164,92,.09);
  font-size: 27px;
}

.custom-audio-player {
  padding: 17px;
  border: 1px solid rgba(255,255,255,.07);
  border-radius: 15px;
  background: rgba(0,0,0,.19);
}

.audio-time {
  display: flex;
  justify-content: space-between;
  color: #9ba99e;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.audio-progress {
  display: block;
  width: 100%;
  height: 5px;
  margin: 13px 0 20px;
  border-radius: 10px;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  background: linear-gradient(
    to right,
    #c9a45c var(--audio-progress),
    rgba(255,255,255,.15) var(--audio-progress)
  );
}

.audio-progress::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #c9a45c;
  border: 2px solid #10271d;
  box-shadow: 0 0 8px rgba(201,164,92,.4);
}

.audio-progress::-moz-range-thumb {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #c9a45c;
  border: 2px solid #10271d;
}

.audio-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 17px;
}

.audio-play,
.audio-skip {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 0;
  cursor: pointer;
  transition: .2s ease;
}

.audio-play {
  width: 51px;
  height: 51px;
  border-radius: 50%;
  background: #c9a45c;
  color: #10271d;
  font-size: 20px;
  box-shadow: 0 5px 18px rgba(201,164,92,.2);
}

.audio-play:hover {
  transform: scale(1.07);
  background: #dfbd78;
}

.audio-skip {
  width: 34px;
  height: 34px;
  background: transparent;
  color: #c9a45c;
  font-size: 18px;
}

.audio-skip:hover:not(:disabled) {
  color: #f4f1e8;
  transform: scale(1.1);
}

.audio-skip:disabled {
  opacity: .3;
  cursor: not-allowed;
}

.audio-volume {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #c9a45c;
  font-size: 17px;
}

.audio-volume input {
  width: 75px;
  accent-color: #c9a45c;
  cursor: pointer;
}

.audio-speed {
  padding: 8px 9px;
  border: 1px solid rgba(201,164,92,.25);
  border-radius: 9px;
  outline: none;
  background: #10271d;
  color: #e8d5a8;
  font-size: 11px;
  cursor: pointer;
}

.audio-speed option {
  background: #10271d;
  color: #f4f1e8;
}

@media (max-width: 600px) {
  .reciter-audio {
    padding: 15px;
  }

  .reciter-audio-info h3 {
    font-size: 19px;
  }

  .custom-audio-player {
    padding: 14px 10px;
  }

  .audio-controls {
    gap: 10px;
  }

  .audio-volume input {
    width: 48px;
  }

  .audio-play {
    width: 45px;
    height: 45px;
  }

  .audio-speed {
    padding: 7px 5px;
  }
}

.quran-back {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 25px;
  padding: 11px 18px;
  border: 1px solid rgba(201,164,92,.28);
  border-radius: 12px;
  color: #c9a45c;
  background: rgba(201,164,92,.06);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: .25s ease;
}

.quran-back span:first-child {
  font-size: 21px;
  line-height: 1;
}

.quran-back:hover {
  background: rgba(201,164,92,.15);
  border-color: #c9a45c;
  transform: translateX(-3px);
}

@media (max-width: 600px) {
  .quran-back {
    margin-bottom: 18px;
    padding: 10px 15px;
  }
}
</style>
