<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Heart, HandHeart } from 'lucide-vue-next'

const zikrlar = [
  {
    arabic: 'سُبْحَانَ اللَّهِ',
    name: 'Subhanalloh',
    meaning: 'Alloh barcha nuqsonlardan pokdir.',
    count: 33,
    category: 'daily'
  },
  {
    arabic: 'الْحَمْدُ لِلَّهِ',
    name: 'Alhamdulillah',
    meaning: 'Barcha hamd Alloh uchundir.',
    count: 33,
    category: 'daily'
  },
  {
    arabic: 'اللَّهُ أَكْبَرُ',
    name: 'Allohu akbar',
    meaning: 'Alloh eng buyukdir.',
    count: 34,
    category: 'daily'
  },
  {
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    name: 'Astag‘firulloh',
    meaning: 'Allohdan mag‘firat so‘rayman.',
    count: 100,
    category: 'morning'
  },
  {
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    name: 'Subhanallohi va bihamdihi',
    meaning: 'Allohni hamd bilan poklab yod etaman.',
    count: 100,
    category: 'morning'
  },
  {
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    name: 'Astag‘firulloh',
    meaning: 'Allohdan mag‘firat so‘rayman.',
    count: 100,
    category: 'evening'
  },
  {
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    name: 'Subhanallohi va bihamdihi',
    meaning: 'Allohni hamd bilan poklab yod etaman.',
    count: 100,
    category: 'evening'
  }
]

const duas = [
  {
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    meaning: 'Ey Rabbimiz! Bizga dunyoda ham yaxshilik, oxiratda ham yaxshilik ato et va bizni do‘zax azobidan saqla.',
    source: 'Baqara surasi, 201-oyat'
  },
  {
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    meaning: 'Ey Rabbim, ilmimni ziyoda qil.',
    source: 'Toha surasi, 114-oyat'
  },
  {
    arabic: 'رَبَّنَا اغْفِرْ لَنَا وَلِوَالِدَيْنَا وَلِلْمُؤْمِنِينَ',
    meaning: 'Ey Rabbimiz! Bizni, ota-onamizni va mo‘minlarni mag‘firat qil.',
    source: 'Ibrohim surasi, 41-oyat'
  },
  {
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    meaning: 'Ey Rabbim! Ko‘ksimni keng qil va ishimni osonlashtir.',
    source: 'Toha surasi, 25–26-oyatlar'
  }
]

const activeCategory = ref('daily')

const categoryNames = {
  all: 'Barchasi',
  daily: 'Kundalik',
  morning: 'Ertalabki',
  evening: 'Kechki'
}

const filteredZikrlar = computed(() => {
  if (activeCategory.value === 'all') return zikrlar

  return zikrlar.filter(
    item => item.category === activeCategory.value
  )
})

const counters = ref(zikrlar.map(() => 0))

const selectedZikr = ref(null)

function openZikr(index) {
  selectedZikr.value = index
}

function closeZikr() {
  selectedZikr.value = null
}
function saveCounters() {
  localStorage.setItem(
    'alHidoyaDhikrCounters',
    JSON.stringify(counters.value)
  )
}

function increment(index) {
  if (counters.value[index] < zikrlar[index].count) {
    counters.value[index]++
    saveCounters()
  }
}

function reset(index) {
  counters.value[index] = 0
  saveCounters()
}

// Shaxsiy tasbeh hisoblagichi
const personalDhikr = ref('Subhanalloh')
const personalCount = ref(0)

function incrementPersonal() {
  personalCount.value++
  localStorage.setItem(
    'alHidoyaPersonalDhikr',
    JSON.stringify({
      name: personalDhikr.value,
      count: personalCount.value
    })
  )
}

function resetPersonal() {
  personalCount.value = 0
  localStorage.setItem(
    'alHidoyaPersonalDhikr',
    JSON.stringify({
      name: personalDhikr.value,
      count: 0
    })
  )
}

function savePersonalName() {
  localStorage.setItem(
    'alHidoyaPersonalDhikr',
    JSON.stringify({
      name: personalDhikr.value,
      count: personalCount.value
    })
  )
}

onMounted(() => {
  try {
    const savedCounters = JSON.parse(
      localStorage.getItem('alHidoyaDhikrCounters') || '[]'
    )

    counters.value = zikrlar.map(
      (_, index) => Number(savedCounters[index]) || 0
    )

    const savedPersonal = JSON.parse(
      localStorage.getItem('alHidoyaPersonalDhikr') || '{}'
    )

    if (savedPersonal.name) {
      personalDhikr.value = savedPersonal.name
    }

    if (Number.isFinite(savedPersonal.count)) {
      personalCount.value = savedPersonal.count
    }
  } catch (error) {
    console.error('Zikr ma’lumotlarini yuklashda xatolik:', error)
  }
})
</script>

<template>
  <main class="dhikr-page">
    <header class="dhikr-header">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="17" />
        Bosh sahifa
      </RouterLink>

      <div class="dhikr-logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL <strong>HIDOYA</strong></div>
    </header>

    <section class="dhikr-hero">
      <span class="dhikr-label">IBODAT VA XOTIRJAMLIK</span>
      <h1>Zikr va duolar</h1>
      <p>Har kuni zikr qilish va duolar bilan qalbni obod etish.</p>
    </section>

    <section class="dhikr-container">
  <div v-if="selectedZikr === null">
    <div class="dhikr-section-title">
      <Heart :size="21" />
      <h2>Kundalik zikrlar</h2>
    </div>

    <div class="dhikr-grid">
      <article
        v-for="(item, index) in zikrlar"
        :key="item.name"
        class="dhikr-card"
      >
        <div class="arabic">{{ item.arabic }}</div>
        <h3>{{ item.name }}</h3>
        <p>{{ item.meaning }}</p>

        <div class="counter">
          {{ counters[index] }} / {{ item.count }}
        </div>

        <div class="counter-actions">
          <button @click="openZikr(index)">
            Boshlash
          </button>
        </div>
      </article>
    </div>
  </div>

  <div v-else class="tasbeh-screen">
    <button class="tasbeh-back" @click="closeZikr">
      <ArrowLeft :size="17" />
      Zikrlar ro‘yxatiga qaytish
    </button>

    <span class="dhikr-label">AL HIDOYA · TASBEH</span>

    <div class="arabic tasbeh-arabic">
      {{ zikrlar[selectedZikr].arabic }}
    </div>

    <h2>{{ zikrlar[selectedZikr].name }}</h2>

    <p>{{ zikrlar[selectedZikr].meaning }}</p>

    <div class="tasbeh-count">
      <strong>{{ counters[selectedZikr] }}</strong>
      <span>/ {{ zikrlar[selectedZikr].count }}</span>
    </div>

    <button
      class="tasbeh-main-button"
      @click="increment(selectedZikr)"
      :disabled="counters[selectedZikr] >= zikrlar[selectedZikr].count"
    >
      Zikr qilish
    </button>

    <button
      class="tasbeh-reset"
      @click="reset(selectedZikr)"
    >
      Hisobni qayta boshlash
    </button>

    <p
      v-if="counters[selectedZikr] >= zikrlar[selectedZikr].count"
      class="tasbeh-complete"
    >
      Zikr soni yakunlandi.
    </p>
  </div>
</section>

    <section class="dhikr-container dua-section">
      <div class="dhikr-section-title">
        <HandHeart :size="21" />
        <h2>Qur'ondan duolar</h2>
      </div>

      <article v-for="dua in duas" :key="dua.source" class="dua-card">
        <div class="arabic">{{ dua.arabic }}</div>
        <p>{{ dua.meaning }}</p>
        <span>{{ dua.source }}</span>
      </article>
    </section>

    <footer class="dhikr-footer">
      © 2026 Al Hidoya. Barcha huquqlar himoyalangan.
    </footer>
  </main>
</template>

<style>
.dhikr-page {
  min-height: 100vh;
  padding-bottom: 35px;
  color: #edf5ef;
  background: #071c16;
  font-family: 'DM Sans', sans-serif;
}

.dhikr-header {
  height: 72px;
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(7, 20, 15, .85);
  border-bottom: 1px solid rgba(255,255,255,.08);
}

.back-link {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #a8bcae;
  text-decoration: none;
  font-size: 13px;
}

.dhikr-logo {
  font-size: 19px;
  letter-spacing: 1.5px;
  color: #c9a45c;
}

.dhikr-logo strong {
  color: #c9a45c;
}

.dhikr-logo::first-letter {
  color: #c9a45c;
}

.dhikr-hero {
  padding: 75px 20px 55px;
  text-align: center;
  background: radial-gradient(ellipse at center, rgba(35,100,67,.2), transparent 70%);
}

.dhikr-label {
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 3px;
}

.dhikr-hero h1 {
  margin-top: 17px;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 600;
}

.dhikr-hero p {
  margin-top: 13px;
  color: #91a99a;
  font-size: 13px;
}

.dhikr-container {
  width: min(1100px, 90%);
  margin: 0 auto 55px;
}

.dhikr-section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 22px;
  color: #c9a45c;
}

.dhikr-section-title h2 {
  color: #edf5ef;
  font-size: 22px;
}

.dhikr-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.dhikr-card,
.dua-card {
  padding: 27px 23px;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 19px;
  background: rgba(255,255,255,.04);
}

.arabic {
  color: #e4d1a7;
  font-family: 'Amiri', serif;
  font-size: 30px;
  line-height: 1.9;
  text-align: center;
  direction: rtl;
}

.dhikr-card h3 {
  margin-top: 15px;
  text-align: center;
  font-size: 17px;
}

.dhikr-card > p {
  min-height: 40px;
  margin-top: 9px;
  color: #91a99a;
  font-size: 12px;
  line-height: 1.7;
  text-align: center;
}

.counter {
  margin: 20px 0 14px;
  color: #c9a45c;
  font-size: 22px;
  font-weight: 600;
  text-align: center;
}

.counter-actions {
  display: flex;
  gap: 9px;
}

.counter-actions button {
  flex: 1;
  padding: 11px;
  border: 1px solid #c9a45c;
  border-radius: 11px;
  background: #c9a45c;
  color: #102319;
  font-weight: 600;
  cursor: pointer;
}

.counter-actions button:disabled {
  opacity: .5;
  cursor: default;
}

.counter-actions .reset-button {
  background: transparent;
  color: #c9a45c;
}

.dua-section {
  margin-top: 65px;
}

.dua-card {
  margin-bottom: 14px;
}

.dua-card p {
  margin-top: 15px;
  color: #c3d1c7;
  font-size: 14px;
  line-height: 1.9;
  text-align: center;
}

.dua-card > span {
  display: block;
  margin-top: 13px;
  color: #c9a45c;
  font-size: 11px;
  text-align: center;
}

.dhikr-footer {
  padding: 25px;
  color: #829488;
  font-size: 11px;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.07);
}

@media (max-width: 700px) {
  .dhikr-grid {
    grid-template-columns: 1fr;
  }

  .dhikr-hero {
    padding: 55px 20px 40px;
  }

  .dhikr-container {
    margin-bottom: 40px;
  }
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

.counter-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 125px;
  margin: 22px 0 17px;
  border: 1px solid rgba(201,164,92,.25);
  border-radius: 18px;
  background: rgba(201,164,92,.06);
}

.counter-label {
  color: #91a99a;
  font-size: 10px;
  letter-spacing: 2px;
}

.counter-display strong {
  color: #c9a45c;
  font-size: 58px;
  line-height: 1.3;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.counter-display small {
  color: #91a99a;
  font-size: 12px;
}

.counter-actions .tasbeh-button {
  flex: 2;
  min-height: 48px;
  font-size: 14px;
}

.counter-actions .tasbeh-button span {
  font-size: 19px;
}

.counter-actions .reset-button {
  flex: 1;
}

.tasbeh-screen {
  max-width: 650px;
  min-height: 480px;
  margin: auto;
  padding: 35px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 1px solid rgba(201,164,92,.22);
  border-radius: 25px;
  background: radial-gradient(
    ellipse at center,
    rgba(35,100,67,.2),
    rgba(255,255,255,.025) 70%
  );
}

.tasbeh-back {
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 40px;
  padding: 10px 15px;
  border: 1px solid rgba(201,164,92,.25);
  border-radius: 10px;
  background: transparent;
  color: #c9a45c;
  cursor: pointer;
}

.tasbeh-arabic {
  margin: 25px 0 10px;
  font-size: 42px;
}

.tasbeh-screen h2 {
  color: #f4f1e8;
  margin: 10px 0;
}

.tasbeh-screen > p {
  color: #91a99a;
}

.tasbeh-count {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 25px 0;
}

.tasbeh-count strong {
  color: #c9a45c;
  font-size: 85px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}

.tasbeh-count span {
  color: #91a99a;
  font-size: 15px;
}

.tasbeh-main-button {
  width: 175px;
  height: 175px;
  border: 8px solid rgba(201,164,92,.2);
  border-radius: 50%;
  background: #c9a45c;
  color: #102319;
  font-size: 19px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 0 35px rgba(201,164,92,.12);
  transition: .2s;
}

.tasbeh-main-button:active {
  transform: scale(.95);
}

.tasbeh-main-button:disabled {
  opacity: .5;
  cursor: default;
}

.tasbeh-reset {
  margin-top: 22px;
  padding: 10px 17px;
  border: 1px solid rgba(201,164,92,.3);
  border-radius: 10px;
  background: transparent;
  color: #c9a45c;
  cursor: pointer;
}

.tasbeh-complete {
  margin-top: 18px;
  color: #c9a45c !important;
}

@media (max-width: 480px) {
  .tasbeh-screen {
    padding: 22px 14px;
  }

  .tasbeh-arabic {
    font-size: 34px;
  }

  .tasbeh-count strong {
    font-size: 70px;
  }

  .tasbeh-main-button {
    width: 150px;
    height: 150px;
  }
}
</style>
