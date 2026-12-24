<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  BookOpen,
  PlayCircle,
  ChevronRight
} from 'lucide-vue-next'

const videoIds = [
  // 1–20
  'iM7uKMl4Mrs',
  '8JFfHL1kwAQ',
  'wPD1DkBrmuo',
  'WGUXwBbcE5I',
  'Yv2sJ9IYzsc',
  'kJIa7orvO00',
  'lGM7k-kwYys',
  'VnkMUHB8gVY',
  'Is1kxaXoMsQ',
  '4hQvVEe0i6s',
  '3QSUNUGPPoI',
  'tJ52KJt5we8',
  'M3-5xfZbyR8',
  'AkQZ4efLa6Y',
  '_9IYW3AVH00',
  'jA5_82m8mWU',
  'vVoJ-KDpHes',
  '_IBXsS6FTgo',
  '9HMX9uQZUbk',
  '_P1mHqEVnC8',

  // 21–44
  'EMItZ8duV7Q',
  'ujk3Yi6qcBk',
  '77k7aSijMXE',
  'Dxbd-VbpRlI',
  'yyWdOtLcL44',
  'SSiinASl5-Y',
  'dmq_jdzLr3E',
  'k92MBpNScW8',
  '2Ga58yLujoo',
  'Dl_kxguFBNg',
  'y3cwjSGCx5k',
  'MKYYsN-fFjs',
  'lB-XRrMhrUc',
  'D8bL5dwvP8Y',
  'WGqqyDkqRgs',
  'YKLtX7vpan8',
  'HqiPVcxyU-Y',
  'Gw5tM_-7eq4',
  'aHM2Y49EfMI',
  'q29Lghh0a8o',
  'fJeqCChE0jg',
  'pUd0VG5szxk',
  'KWaSKv9QlOE',
  'Asik9wpDLTY',

  // 45–60
  'KPuBdVijo9g',
  'FuGTgI9_0O8',
  'Gc3sWpMgLoQ',
  'INgOJ-XT-C4',
  'wGov2cIjg9k',
  'mX_HLpqwgCQ',
  'FORAhbAYvMU',
  '_yLdGd0_a8c',
  'VJXyJxzo12s',
  'ZL1frKRuCwU',
  'eHlgdTDi9Xg',
  'H8KykAETEBA',
  'K0XZ3kVNwiI',
  'wU5q1w9N_M0',
  'gtPawyTBMA8',
  'fZ8wXtXu7zc',

  // 61–97
  'N6LYORgTQKs',
  'qNCWNA1kDfs',
  '_nEk7MocpVU',
  '56hOXMPXCG4',
  'OPh6MTXeyI4',
  'hVhR_cbeJJ0',
  '2yHUfCeGwG8',
  'NokyoptdQDk',
  'AyKSm7xc5jY',
  'C6LpiI8UvPE',
  '4Up_jCZYI_w',
  't03loQrM-Hw',
  '5fdyordhgn0',
  'CDkxH6KtxYE',
  'ZU1gNy5vbKs',
  'foPRWbNE5js',
  'v2_MccTchFs',
  'ONAQPs4KL84',
  '-6wL-DZFnO8',
  'F7xgPbwsV-M',
  '8jvinsd9OBw',
  'J_8-MsSQDwI',
  'eUjQNS17JA0',
  'TOGUABj21GI',
  'BMS5aFDYPa4',
  '0-kHq3sOpw0',
  '7JF87TIxk3A',
  'O4ZePAXEoms',
  'ilQJ220BvMw',
  'aj8hcTv8gQo',
  'bEgJAEHM7Do',
  'B7Mk2XdZiIw',
  'ZH6quypWRJY',
  'QKFwq2-2TR0',
  'y_lPOfDHWdc',
  '--_dWF-vpTo',
  'KiOZ-kdTz28'
]

const lessons = [
  {
    title: 'Kirish',
    description: 'Aqidatut Tahoviya asari va uning muallifi bilan tanishuv.',
    content: 'Aqidatut Tahoviya Imom Abu Ja’far Tahoviy tomonidan yozilgan mashhur aqida asaridir.'
  },
  {
    title: 'Aqida ilmi nima?',
    description: 'Aqida ilmining mazmuni va ahamiyati.',
    content: 'Aqida ilmi musulmon kishining e’tiqod asoslarini o‘rgatadi.'
  },
  {
    title: 'Aqidatut Tahoviyaning sharhlari',
    description: 'Asarning ulamolar tomonidan sharhlanishi.',
    content: 'Aqidatut Tahoviya musulmon olamida mashhur aqida matnlaridan biridir.'
  },
  {
    title: 'Aqidalarning asli uch toifadir',
    description: 'E’tiqod masalalarining asosiy yo‘nalishlari.',
    content: 'Aqida masalalarini to‘g‘ri tushunish uchun ularning asoslarini o‘rganish zarur.'
  },
  {
    title: 'Imom Tahoviy va Abu Hanifa yo‘li',
    description: 'Imom Tahoviyning aqidaviy qarashlari.',
    content: 'Imom Tahoviy o‘z aqidasida Abu Hanifa rahimahulloh yo‘lini bayon qilgan.'
  },
  {
    title: 'Abu Hanifa va uning shogirdlari',
    description: 'Hanafiy aqida maktabining shakllanishi.',
    content: 'Abu Hanifa va uning shogirdlari islom ilmiy merosida muhim o‘rin tutadi.'
  },
  {
    title: 'Aqida ilmi dinning asosidir',
    description: 'Aqidaning musulmon hayotidagi o‘rni.',
    content: 'To‘g‘ri e’tiqod ibodat va amallarning muhim asosidir.'
  },
  {
    title: 'Usul ad-din',
    description: 'Din asoslari va kalom ilmi.',
    content: 'Usul ad-din e’tiqodning asosiy masalalarini o‘rganuvchi ilmiy yo‘nalishdir.'
  },
  {
    title: 'Allohni tanish',
    description: 'Alloh taoloni tanish va Unga olib boradigan yo‘l.',
    content: 'Alloh taoloni tanish musulmon e’tiqodining eng muhim masalasidir.'
  },
  {
    title: 'Aqida ilmining xulosasi',
    description: 'Birinchi mavzularning umumiy takrori.',
    content: 'O‘rganilgan aqida asoslarini mustahkamlash va takrorlash.'
  },
  ...Array.from({ length: 87 }, (_, i) => ({
    title: `${i + 11}-dars`,
    description: 'Aqidatut Tahoviya darsining mavzusi.',
    content: 'Ushbu darsning mavzusi va batafsil matni video manbasi asosida to‘ldiriladi.'
  }))
]

lessons.forEach((lesson, index) => {
  lesson.videoUrl = videoIds[index]
    ? `https://www.youtube.com/embed/${videoIds[index]}?playsinline=1&rel=0`
    : ''
})


const officialTitles = [
  'Kirish',
  'Aqidatut Tahoviyaning tan olingan ulamolaridan qisqa sharhlar',
  'Tahlil va naqd (tanqid)',
  'Aqidalarning asli uch toifadir',
  'Imom Tahoviy o‘zining aqidasini Abu Hanifa yo‘liga bino qilgan',
  'Abu Hanifa va uning ikkita sohibi — Imom Abu Yusuf va Imom Muhammad',
  'Aqida ilmi — dinning usuli, deyiladi',
  'Usul ad-din — din asoslari va kalom ilmi',
  'Allohni tanish va unga olib boradigan yo‘lni anglash',
  'Ash’ariylar va moturidiylarning Allohni tanish haqidagi qarashlari',
  'Agar fitrat inson tabiati islom bo‘lganida edi...',
  'Allohning borligi to‘g‘risida hamasr salafiylarning fikri',
  'Allohning bor ekanligiga dalillardan ash’ariylar va moturidiylarning fikri',
  'Ikki toifaning o‘rtasini tahlil va tanqid qilish',
  'Imom Tahoviy nazdida Allohning salbiy sifatlari',
  'Allohning qadim va boqiy sifatining istilohiy ma’nosi',
  'Allohning qadim va boqiy sifatlarini isbot qilish haqida',
  'Allohning qadim va boqiy sifatlarini isbot qilish haqida (davomi)',
  'Hadisi sharifda Allohning qadim sifatining lafzi kelishi',
  'Alloh taolo boqiy va davomiydir',
  'Imom Tahoviy Allohni maxluqlariga o‘xshatmasligi haqidagi bob',
  'Alloh O‘zi yaratgan maxluqlariga o‘xshash emasligi haqida',
  'Alloh taoloning O‘zi yaratgan narsalarga xilof keluvchi sifati',
  'Ash’ariy va moturidiylar bilan Imom Tahoviyning mushtarak fikrlari',
  'Mavzu aniqlanmoqda',
  'Alloh taologa insonning biror sifatini bergan kishining hukmi',
  'Allohni poklashlikda Qur’on va hadisdan dalillar',
  'Allohni poklashlik uchun salafi solihlar aytgan naqllar',
  'Imom Tahoviyning «Alloh o‘z zoti bilan qoyim turuvchi» bobidagi so‘zi',
  'Salafiylarning «Alloh o‘z zoti bilan qoyim turuvchi» bobidagi so‘zi'
]

const officialTitles2 = [
  'Ash’ariy va moturidiylarning “Alloh o‘z zoti bilan qoim turuvchi” bobidagi so‘zi',
  'Tahlil va tanqid qilish bobi',
  'Salafiylarning Allohga oliy makonni isbot qilishligi',
  'Allohning birligi to‘g‘risidagi bob',
  'Imom Tahoviy va salafiylarning Allohning birligi haqidagi fikrlari',
  'Salafiylar bilan moturidiy va ash’ariylarning Allohning birligi haqidagi fikrlari',
  'Ash’ariy va moturidiylarning vahdoniya sifati haqidagi fikrlari',
  'Ibodatga yolg‘iz Alloh haqli ekanligi to‘g‘risidagi bahs',
  'Hamasr bo‘lgan salafiylar bilan ash’ariy va moturidiylarning ittifoqi',
  'Makka kofirlarining rububiyat tavhidi bilan tavhidlangan degan da’voning xatoligi',
  '3-fasl: Ma’oniy sifatlar',
  'Allohning qudrat sifati',
  'Qudrat Allohga aql va naql dalolati bilan sobit bo‘lgandir',
  'Qudrat Allohga aql va naql dalolati bilan sobit bo‘lgandir (davomi)',
  'Ash’ariy va moturidiylarning qudrat haqida qilgan ta’riflari',
  'Har bir mumkin bo‘lgan narsaga qodir bo‘lish xunuklikka qodir bo‘lishni ham o‘z ichiga oladimi?',
  'Ash’ariy va moturidiylar va salafiylar o‘rtasida tahlil va tanqid',
  'Ash’ariy va moturidiylar va salafiylar o‘rtasida tahlil va tanqid (davomi)',
  'Salafiylarning umumligidagi xilofi',
  'Iroda sifati',
  'Iroda sifati (davomi)',
  'Mavzu aniqlanmoqda',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Mavzu aniqlanmoqda',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)'
]


const titles31to60 = [
  'Ashariy va moturidiylarning “Alloh o‘z zoti bilan qoim turuvchi” bobidagi so‘zi',
  'Tahlil va tanqid qilish bobi',
  'Salafiylarning Allohga oliy makonni isbot qilishligi',
  'Allohning birligi to‘g‘risidagi bob',
  'Imom Tahoviy va salafiylarning Allohning birligi haqidagi fikrlari',
  'Salafiylar bilan moturidiy va ash’ariylarning Allohning birligi haqidagi fikrlari',
  'Ash’ariy va moturidiylarning vahdoniya sifati haqidagi fikrlari',
  'Ibodatga yolg‘iz Alloh haqli ekanligi to‘g‘risidagi bahs',
  'Hamasr bo‘lgan salafiylar bilan ash’ariy va moturidiylarning ittifoqi',
  'Makka kofirlarining rububiyat tavhidi bilan tavhidlangan degan da’voning xatoligi',
  '3-fasl: Ma’oniy sifatlar',
  'Allohning qudrat sifati',
  'Qudrat Allohga aql va naql dalolati bilan sobit bo‘lgandir',
  'Qudrat Allohga aql va naql dalolati bilan sobit bo‘lgandir (davomi)',
  'Ash’ariy va moturidiylarning qudrat haqida qilgan ta’riflari',
  'Har bir mumkin bo‘lgan narsaga qodir bo‘lish xunuklikka qodir bo‘lishni ham o‘z ichiga oladimi?',
  'Ash’ariy va moturidiylar va salafiylar o‘rtasida tahlil va tanqid',
  'Ash’ariy va moturidiylar va salafiylar o‘rtasida tahlil va tanqid (davomi)',
  'Salafiylarning umumligidagi xilofi',
  'Iroda sifati',
  'Iroda sifati (davomi)',
  'Mavzu aniqlanmoqda',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Mavzu aniqlanmoqda',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)',
  'Ash’ariy va moturidiylarning iroda sifatiga dalillari (davomi)'
]

titles31to60.forEach((title, index) => {
  lessons[index + 30].title = title
})


officialTitles2.forEach((title, index) => {
  lessons[index + 30].title = title
})


officialTitles.forEach((title, index) => {
  if (title) lessons[index].title = title
})


const titles61to90 = [
  'Salafiylarning hujjat qiladigan 3-dalilning bahsi',
  'Salafiylar hujjat qiladigan 5-dalilning bahsi',
  'Salafiylar va ahli sunnaning iroda masalasida qaysi tarafning dalili quvvatli ekani',
  'Ahli sunna nazdida Allohning ilm sifati',
  'Ilm sifati sharhi',
  'Moturidiylar ilm sifatini qanday tushunishgan?',
  'Alloh bandalarning ajallarini bitib qo‘ygani va taqdir haqida',
  'Alloh taoloning ilmi haqida',
  'Qazo va qadar',
  'Qazo va qadar (davomi)',
  'Alloh taoloning barhayot ekani',
  'Alloh taoloning “Barhayot” degan sifatiga doir masalalar',
  'Alloh taoloning “Barhayot” degan sifatiga doir masalalar (davomi)',
  'Alloh taoloning “Barhayot” degan sifatiga doir masalalar (davomi)',
  'Allohning Kalomini salafiylar qanday tushunishadi?',
  'Allohning Kalomiga doir bahslar',
  'Allohning Kalomiga doir bahslar (davomi)',
  'Allohning Kalomiga doir masalalar',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Allohning Kalomiga doir masalalar (davomi)',
  'Moturidiy va ash’ariylarda Kalom bahsining xulosasi',
  'Moturidiy va ash’ariylarda Kalom bahsining xulosasi (davomi)',
  'Kalom masalasi xulosasi',
  'Ahli sunna va salafiylar o‘rtasidagi ayrim ixtilofli masalalar bayoni',
  'Salafiylar Alloh taologa “hodis”lik sifatlarini nisbat berishlari'
]

titles61to90.forEach((title, index) => {
  lessons[index + 60].title = title
})

const showLessons = ref(false)
const selectedIndex = ref(0)
const selectedLesson = computed(() => lessons[selectedIndex.value])

function chooseLesson(index) {
  selectedIndex.value = index
  showLessons.value = false
}

function previousLesson() {
  if (selectedIndex.value > 0) {
    selectedIndex.value--
  }
}

function nextLesson() {
  if (selectedIndex.value < lessons.length - 1) {
    selectedIndex.value++
  }
}
</script>

<template>
  <main class="aqida-page">
    <header class="aqida-header">
      <RouterLink to="/knowledge" class="back-link">
        <ArrowLeft :size="17" />
        Islomiy bilimlar
      </RouterLink>

      <div class="aqida-logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL <strong>HIDOYA</strong></div>
    </header>

    <section class="aqida-hero">
      <span>AL HIDOYA · ILM VA MA'RIFAT</span>
      <h1>Aqida ilmi</h1>
      <p>Iymon asoslarini bosqichma-bosqich o‘rganing.</p>

      <div class="course-info">
        <span><BookOpen :size="16" /> 97 ta dars</span>
        <span><PlayCircle :size="16" /> Video darslar</span>
      </div>
    </section>

    <section class="aqida-layout">
      <aside class="lesson-sidebar" :class="{ 'lessons-open': showLessons }">
  <h2>Kurs darslari</h2>

  <button
    v-for="(lesson, index) in lessons"
    :key="index"
    class="lesson-item"
    :class="{ active: selectedIndex === index }"
    @click="chooseLesson(index)"
  >
    <span class="lesson-number">{{ index + 1 }}</span>
    <span class="lesson-name">{{ lesson.title }}</span>
    <ChevronRight :size="16" />
  </button>
</aside>

<button
  class="mobile-lessons-toggle"
  @click="showLessons = !showLessons"
>
  <BookOpen :size="18" />
  {{ showLessons ? 'Darslar ro‘yxatini yopish' : 'Barcha darslar (97)' }}
  <ChevronRight
    :size="17"
    :class="{ rotated: showLessons }"
  />
</button>

<div class="lesson-content">
  <span class="lesson-label">
    {{ String(selectedIndex + 1).padStart(2, '0') }} · DARS
  </span>

  <h2>{{ selectedLesson.title }}</h2>
  <p class="lesson-description">
    {{ selectedLesson.description }}
  </p>

  <!-- Video dars -->
  <section class="media-section">
  <h3>
    <PlayCircle :size="20" />
    Dars videosi
  </h3>

  <div v-if="selectedLesson.videoUrl" class="video-frame">
    <iframe
      :src="selectedLesson.videoUrl"
      :title="selectedLesson.title"
      allowfullscreen
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    ></iframe>
  </div>

  <div v-else class="media-placeholder">
    <PlayCircle :size="38" />
    <p>Ushbu dars videosi hali ulanmagan.</p>
  </div>
</section>

  <!-- Dars matni -->
  <section class="text-section">
    <h3><BookOpen :size="19" /> Dars matni</h3>

    <p class="lesson-paragraph">
  {{ selectedLesson.content }}
</p>

    <div class="source-note">
      <strong>O‘rganish uchun eslatma</strong>
      <p>
        Mavzuni diqqat bilan o‘qing. Asosiy tushunchalarni
        o‘zlashtirib, keyingi darsga o‘ting.
      </p>
    </div>
  </section>

  <!-- Oldingi va keyingi dars -->
  <div class="lesson-navigation">
    <button
      @click="previousLesson"
      :disabled="selectedIndex === 0"
    >
      <ArrowLeft :size="15" /> Oldingi dars
    </button>

    <button
      @click="nextLesson"
      :disabled="selectedIndex === lessons.length - 1"
    >
      Keyingi dars <ChevronRight :size="15" />
    </button>
  </div>
</div>

    </section>

    <footer class="aqida-footer">
      © 2026 AL HIDOYA. Barcha huquqlar himoyalangan.
    </footer>
  </main>
</template>

<style scoped>
.aqida-page {
  min-height: 100vh;
  background: #071c16;
  color: #edf5ef;
  padding-bottom: 25px;
}

.aqida-header {
  height: 72px;
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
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

.aqida-logo {
  color: #c9a45c;
  font-size: 19px;
  letter-spacing: 1.5px;
}

.aqida-hero {
  text-align: center;
  padding: 65px 20px 45px;
  background: radial-gradient(ellipse at center, rgba(35,100,67,.2), transparent 70%);
}

.aqida-hero > span,
.lesson-label {
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 2px;
}

.aqida-hero h1 {
  margin-top: 15px;
  font-size: clamp(32px,5vw,46px);
}

.aqida-hero > p {
  color: #91a99a;
  margin-top: 12px;
  font-size: 14px;
}

.course-info {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 25px;
}

.course-info span {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #c3d1c7;
  font-size: 12px;
}

.course-info svg,
.lesson-content h3 svg {
  color: #c9a45c;
}

.aqida-layout {
  width: min(1500px, 96%);
  margin: 25px auto 55px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.lesson-sidebar,
.lesson-content {
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 18px;
  background: rgba(255,255,255,.035);
  padding: 24px;
}

.lesson-sidebar h2 {
  font-size: 17px;
  margin-bottom: 20px;
}

.lesson-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  padding: 12px 9px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: #b9c9bd;
  background: transparent;
  cursor: pointer;
  margin-bottom: 5px;
}

.lesson-item.active {
  color: #e7c783;
  background: rgba(201,164,92,.1);
  border-color: rgba(201,164,92,.2);
}

.lesson-number {
  min-width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: rgba(255,255,255,.06);
  font-size: 11px;
}

.lesson-name {
  flex: 1;
  font-size: 12px;
}

.lesson-content h2 {
  font-size: clamp(23px,3vw,30px);
  margin-top: 13px;
}

.lesson-description,
.muted {
  color: #91a99a;
  font-size: 13px;
  margin-top: 10px;
  line-height: 1.7;
}

.media-section,
.text-section,
.audio-section,
.test-section {
  margin-top: 30px;
}

.lesson-content h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  margin-bottom: 17px;
}

.media-placeholder {
  min-height: 220px;
  border-radius: 14px;
  background: #0d2a20;
  border: 1px solid rgba(201,164,92,.16);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-align: center;
  padding: 20px;
  color: #c9a45c;
}

.media-placeholder strong {
  color: #edf5ef;
  font-size: 14px;
}

.media-placeholder p {
  color: #91a99a;
  font-size: 12px;
}

.video-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
}

.video-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
  border-radius: 13px;
}

.lesson-paragraph {
  padding: 15px 17px;
  margin-bottom: 10px;
  border-radius: 10px;
  background: rgba(255,255,255,.035);
  color: #c3d1c7;
  font-size: 13px;
  line-height: 1.9;
}

.source-note {
  margin-top: 18px;
  padding: 16px;
  border-left: 3px solid #c9a45c;
  background: rgba(201,164,92,.07);
  border-radius: 5px;
}

.source-note strong {
  color: #e7c783;
  font-size: 13px;
}

.source-note p {
  color: #91a99a;
  font-size: 12px;
  line-height: 1.8;
  margin-top: 8px;
}

.audio-section audio {
  width: 100%;
}

.question-card {
  padding: 18px;
  margin-bottom: 15px;
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 12px;
}

.question-card > strong {
  display: block;
  font-size: 13px;
  margin-bottom: 15px;
}

.answer-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  color: #b9c9bd;
  font-size: 12px;
  cursor: pointer;
}

.answer-option input {
  accent-color: #c9a45c;
}

.correct-icon {
  color: #80c89a;
  margin-left: auto;
}

.submit-test,
.lesson-navigation button {
  padding: 12px 17px;
  border-radius: 9px;
  border: 1px solid rgba(201,164,92,.3);
  background: rgba(201,164,92,.1);
  color: #e7c783;
  cursor: pointer;
  font-size: 12px;
}

.submit-test:disabled,
.lesson-navigation button:disabled {
  opacity: .4;
  cursor: not-allowed;
}

.test-result {
  color: #e7c783;
  padding: 15px;
}

.lesson-navigation {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-top: 30px;
}

.lesson-navigation button {
  display: flex;
  align-items: center;
  gap: 7px;
}

.aqida-footer {
  text-align: center;
  padding: 25px;
  border-top: 1px solid rgba(255,255,255,.07);
  color: #829488;
  font-size: 11px;
}

@media(max-width:800px) {
  .aqida-layout {
    grid-template-columns: 1fr;
  }

  .lesson-sidebar {
    padding: 18px;
  }

  .course-info {
    gap: 12px;
  }
}

@media(max-width:500px) {
  .aqida-header {
    padding: 0 4%;
  }

  .aqida-logo {
    font-size: 15px;
  }

  .lesson-content {
    padding: 18px;
  }

  .lesson-navigation button {
    padding: 10px;
    font-size: 11px;
  }
}
.knowledge-card {
  display: block;
  color: inherit;
  text-decoration: none;
  transition: .3s ease;
}

.knowledge-card:not(.card-disabled) {
  cursor: pointer;
}

.knowledge-card:not(.card-disabled):hover {
  transform: translateY(-5px);
  border-color: rgba(201,164,92,.5);
}

.card-disabled {
  cursor: default;
}

.video-frame {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 16px;
  background: #000;
}

.video-frame iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: block;
  border: 0;
  border-radius: 16px;
}

.video-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 16px;
  background: #000;
}

.video-frame iframe {
  width: 100%;
  height: 100%;
  border: none;
}

.mobile-lessons-toggle {
  display: none;
}

@media (max-width: 800px) {
  .aqida-layout {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .mobile-lessons-toggle {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 15px;
    border: 1px solid rgba(201,164,92,.3);
    border-radius: 12px;
    background: rgba(201,164,92,.08);
    color: #e7c783;
    font-size: 13px;
    cursor: pointer;
  }

  .lesson-sidebar {
    display: none;
    width: 100%;
    box-sizing: border-box;
  }

  .lesson-sidebar.lessons-open {
    display: block;
  }

  .lesson-content {
    width: 100%;
    box-sizing: border-box;
  }
}

.lesson-content {
  width: 100%;
  min-width: 0;
  padding: 30px;
}

.media-section {
  width: 100%;
}

.video-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  min-height: 400px;
  position: relative;
}

.video-frame iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: none;
}

@media (max-width: 600px) {
  .video-frame {
    min-height: 220px;
  }
}

@media (max-width: 800px) {
  .aqida-layout {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .mobile-lessons-toggle {
    display: flex;
  }

  .lesson-sidebar {
    display: none;
    width: 100%;
    box-sizing: border-box;
  }

  .lesson-sidebar.lessons-open {
    display: block;
  }

  .lesson-content {
    width: 100%;
    box-sizing: border-box;
  }
}
</style>
