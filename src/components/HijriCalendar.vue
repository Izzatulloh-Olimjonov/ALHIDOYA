
<script setup>
import { ref, computed } from 'vue'
import {
  ChevronLeft,
  ChevronRight,
  MoonStar,
  CalendarDays,
  Star
} from 'lucide-vue-next'

const hijriMonths = [
  'Muharram', 'Safar', 'Rabiul avval',
  'Rabiul oxir', 'Jumodul avval', 'Jumodul oxir',
  'Rajab', 'Sha’bon', 'Ramazon',
  'Shavvol', 'Zulqa’da', 'Zulhijja'
]

const weekDays = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya']

const today = new Date()
const gregorianDate = computed(() =>
  new Intl.DateTimeFormat('uz-UZ', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(today)
)

const islamicEvents = [
  { day: 1, month: 1, name: 'Hijriy yangi yil', description: 'Muharram oyining boshlanishi' },
  { day: 10, month: 1, name: 'Ashuro kuni', description: 'Muharram oyining o‘ninchi kuni' },
  { day: 12, month: 3, name: 'Mavlid an-Nabiy', description: 'An’anaviy ravishda qayd etiladigan sana' },
  { day: 27, month: 7, name: 'Isro va Me’roj', description: 'An’anaviy ravishda eslanadigan tun' },
  { day: 15, month: 8, name: 'Baroat kechasi', description: 'Sha’bon oyining o‘rtasi' },
  { day: 1, month: 9, name: 'Ramazon boshlanishi', description: 'Ro‘za oyining birinchi kuni' },
  { day: 27, month: 9, name: 'Laylatul Qadr', description: 'Qadr kechasi uchun keng tarqalgan sana' },
  { day: 1, month: 10, name: 'Ramazon hayiti', description: 'Iyd al-Fitr' },
  { day: 9, month: 12, name: 'Arafa kuni', description: 'Zulhijja oyining to‘qqizinchi kuni' },
  { day: 10, month: 12, name: 'Qurbon hayiti', description: 'Iyd al-Adha' }
]
const hijriDate = new Intl.DateTimeFormat(
  'en-US-u-ca-islamic-umalqura',
  { day: 'numeric', month: 'numeric', year: 'numeric' }
).formatToParts(today)

const currentDay = Number(hijriDate.find(p => p.type === 'day')?.value)
const currentMonth = Number(hijriDate.find(p => p.type === 'month')?.value)
const currentYear = Number(hijriDate.find(p => p.type === 'year')?.value)

const monthIndex = ref(currentMonth - 1)
const year = ref(currentYear)

const monthName = computed(() => hijriMonths[monthIndex.value])

const monthStart = computed(() => {
  const date = new Date(Date.UTC(year.value, monthIndex.value, 1))
  const parts = new Intl.DateTimeFormat(
    'en-US-u-ca-islamic-umalqura',
    { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }
  ).formatToParts(date)

  return Number(parts.find(p => p.type === 'month')?.value)
})

const days = computed(() => {
  const result = []
  const firstDay = new Date(Date.UTC(year.value, monthIndex.value, 1)).getUTCDay()
  const offset = (firstDay + 6) % 7

  for (let i = 0; i < offset; i++) result.push(null)

  for (let i = 1; i <= 30; i++) result.push(i)

  return result
})

function changeMonth(step) {
  let next = monthIndex.value + step

  if (next < 0) {
    monthIndex.value = 11
    year.value--
  } else if (next > 11) {
    monthIndex.value = 0
    year.value++
  } else {
    monthIndex.value = next
  }
}

function isToday(day) {
  return day === currentDay &&
    monthIndex.value === currentMonth - 1 &&
    year.value === currentYear
}

function isIslamicEvent(day) {
  return islamicEvents.some(event =>
    event.day === day &&
    event.month === monthIndex.value + 1
  )
}

function getEventName(day) {
  return islamicEvents.find(event =>
    event.day === day &&
    event.month === monthIndex.value + 1
  )?.name
}
</script>

<template>
  <section id="calendar" class="hijri-section">
    <div class="hijri-container">

      <div class="hijri-heading">
        <div class="hijri-heading-icon">
          <MoonStar :size="22" />
        </div>
        <span class="hijri-label">AL HIDOYA · ISLOMIY TAQVIM</span>
        <h2>Hijriy taqvim</h2>
        <p>Muqaddas oylar va muhim sanalarni kuzatib boring.</p>
      </div>

      <div class="hijri-card">

        <div class="hijri-decoration"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg></div>

        <div class="hijri-date-top">
          <div class="hijri-icon">
            <MoonStar :size="32" />
          </div>
          <span>BUGUNGI HIJRIY SANA</span>
        </div>

        <h3>{{ currentDay }}</h3>
        <div class="hijri-current-month">
          {{ hijriMonths[currentMonth - 1] }}
        </div>
        <div class="hijri-year">{{ currentYear }}-yil</div>
<div class="gregorian-date">
  <CalendarDays :size="18" />
  <div>
    <span>MILODIY SANA</span>
    <strong>{{ gregorianDate }}</strong>
  </div>
</div>
        <div class="hijri-divider"></div>

        <div class="hijri-calendar-header">
          <div class="calendar-title">
            <CalendarDays :size="21" />
            <span>Oylik taqvim</span>
          </div>

          <div class="hijri-navigation">
            <button @click="changeMonth(-1)" aria-label="Oldingi oy">
              <ChevronLeft />
            </button>

            <div class="month-label">
              <strong>{{ monthName }}</strong>
              <span>{{ year }}-hijriy yil</span>
            </div>

            <button @click="changeMonth(1)" aria-label="Keyingi oy">
              <ChevronRight />
            </button>
          </div>
        </div>

        <div class="calendar-grid">
          <div
  v-for="(day, index) in days"
  :key="index"
  class="calendar-day"
  :class="{
    today: day && isToday(day),
    event: day && isIslamicEvent(day),
    empty: !day
  }"
  :title="day ? getEventName(day) || '' : ''"
>
  <span v-if="day">{{ day }}</span>

  <span
    v-if="day && isIslamicEvent(day)"
    class="event-dot"
  ></span>

  <Star v-if="day && isToday(day)" :size="11" />
</div>

          <div
            v-for="(day, index) in days"
            :key="index"
            class="calendar-day"
            :class="{
  today: day && isToday(day),
  event: day && isIslamicEvent(day),
  empty: !day
}"
:title="day ? getEventName(day) || '' : ''"
          >
            <span
  v-if="day && isIslamicEvent(day)"
  class="event-dot"
></span>
            <Star v-if="day && isToday(day)" :size="11" />
          </div>
        </div>

        <div class="hijri-legend">
          <span class="legend-dot"></span>
          Bugungi sana
        </div>

        <div class="hijri-month-list">
          <div class="month-list-title">Hijriy yil oylari</div>

          <div class="hijri-months">
            <button
              v-for="(month, index) in hijriMonths"
              :key="month"
              :class="{ active: index === monthIndex }"
              @click="monthIndex = index"
            >
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              {{ month }}
            </button>
          </div>
        </div>
<div class="islamic-events">
  <div class="events-heading">
    <Star :size="20" />
    <div>
      <h3>Islomdagi muhim kunlar</h3>
      <p>Hijriy yil davomida muhim sanalar</p>
    </div>
  </div>

  <div class="events-list">
    <div
      v-for="event in islamicEvents"
      :key="event.name"
      class="event-item"
    >
      <div class="event-date">
        {{ event.day }}
        <span>{{ hijriMonths[event.month - 1] }}</span>
      </div>

      <div class="event-info">
        <strong>{{ event.name }}</strong>
        <p>{{ event.description }}</p>
      </div>
    </div>
  </div>
</div>
      </div>
    </div>
  </section>
</template>

<style scoped>

.hijri-section {
  min-height: 100vh;
  padding: 80px 20px;
  color: #f4ead4;
  background:
    radial-gradient(circle at 15% 15%, rgba(201,164,92,.12), transparent 35%),
    radial-gradient(circle at 85% 80%, rgba(27,118,83,.18), transparent 40%),
    #080b09;
}

.hijri-container {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
}

/* Sarlavha */
.hijri-heading {
  text-align: center;
  margin-bottom: 38px;
}

.hijri-heading-icon {
  width: 54px;
  height: 54px;
  margin: 0 auto 17px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d8b56d;
  border: 1px solid rgba(201,164,92,.4);
  border-radius: 17px;
  background: rgba(201,164,92,.09);
  box-shadow: 0 0 30px rgba(201,164,92,.08);
}

.hijri-label {
  display: block;
  color: #c9a45c;
  font-size: 11px;
  letter-spacing: 3px;
  margin-bottom: 12px;
}

.hijri-heading h2 {
  margin: 0;
  color: #f2dfb7;
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(34px, 5vw, 48px);
  font-weight: 600;
}

.hijri-heading p {
  margin-top: 10px;
  color: #a8afa4;
  font-size: 14px;
}

/* Asosiy karta */
.hijri-card {
  position: relative;
  overflow: hidden;
  max-width: 760px;
  margin: auto;
  padding: 38px;
  border: 1px solid rgba(201,164,92,.35);
  border-radius: 26px;
  background: rgba(18,39,29,.48);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow:
    0 20px 60px rgba(0,0,0,.25),
    inset 0 1px 0 rgba(255,255,255,.09);
}

.hijri-decoration {
  position: absolute;
  top: 15px;
  right: 25px;
  color: rgba(201,164,92,.09);
  font-size: 100px;
  pointer-events: none;
}

/* Bugungi sana */
.hijri-date-top {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 13px;
  color: #c9a45c;
  font-size: 11px;
  letter-spacing: 2px;
  font-weight: 600;
}

.hijri-icon {
  color: #d8b56d;
}

.hijri-card h3 {
  margin: 20px 0 0;
  text-align: center;
  color: #e6c77f;
  font-family: 'Cormorant Garamond', serif;
  font-size: 76px;
  line-height: 1;
  font-weight: 600;
}

.hijri-current-month {
  margin-top: 8px;
  text-align: center;
  color: #f4ead4;
  font-size: 25px;
  font-weight: 500;
}

.hijri-year {
  margin-top: 5px;
  text-align: center;
  color: #9da99b;
  font-size: 14px;
}

.hijri-divider {
  width: 100%;
  height: 1px;
  margin: 30px 0;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(201,164,92,.55),
    transparent
  );
}

/* Kalendar sarlavhasi */
.hijri-calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;
}

.calendar-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #e8d5ae;
  font-size: 17px;
  font-weight: 600;
}

.calendar-title svg {
  color: #c9a45c;
}

/* Oy navigatsiyasi */
.hijri-navigation {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hijri-navigation button {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #d9c18e;
  background: rgba(255,255,255,.06);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(201,164,92,.4);
  border-radius: 10px;
  cursor: pointer;
  transition: .25s;
}

.hijri-navigation button:hover {
  color: #101811;
  background: #c9a45c;
}

.month-label {
  min-width: 125px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  color: #f0d69b;
}

.month-label strong {
  font-size: 14px;
}

.month-label span {
  color: #929d91;
  font-size: 11px;
}

/* Kalendar kataklari */
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 9px;
}

.calendar-weekday {
  padding: 10px 0;
  text-align: center;
  color: #c9a45c;
  font-size: 12px;
  font-weight: 600;
}

.calendar-day {
  min-height: 58px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  color: #e5e5d8;
  background: rgba(255,255,255,.045);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 12px;
  backdrop-filter: blur(10px);
  transition: .25s;
}

.calendar-day:not(.empty):not(.today):hover {
  color: #f0d69b;
  background: rgba(201,164,92,.16);
  border-color: rgba(201,164,92,.5);
}

.calendar-day.today {
  color: #101811;
  font-weight: 700;
  background: linear-gradient(135deg,#e2c47e,#b58b42);
  border-color: #e2c47e;
  box-shadow: 0 0 20px rgba(201,164,92,.2);
}

.calendar-day.empty {
  background: transparent;
  border-color: transparent;
}

/* Izoh */
.hijri-legend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-top: 20px;
  color: #aab1a5;
  font-size: 12px;
}

.legend-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #d8b56d;
  box-shadow: 0 0 10px rgba(216,181,109,.5);
}

/* Hijriy oylar */
.hijri-month-list {
  margin-top: 35px;
  padding-top: 25px;
  border-top: 1px solid rgba(201,164,92,.2);
}

.month-list-title {
  margin-bottom: 16px;
  color: #e8d5ae;
  font-size: 16px;
  font-weight: 600;
}

.hijri-months {
  display: grid;
  grid-template-columns: repeat(3, minmax(0,1fr));
  gap: 10px;
}

.hijri-months button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 13px;
  color: #c5c9bc;
  background: rgba(255,255,255,.045);
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 12px;
  backdrop-filter: blur(12px);
  cursor: pointer;
  font-size: 13px;
  transition: .25s;
}

.hijri-months button span {
  color: #c9a45c;
  font-size: 11px;
}

.hijri-months button:hover,
.hijri-months button.active {
  color: #f0d69b;
  background: rgba(201,164,92,.15);
  border-color: rgba(201,164,92,.5);
}

/* Planshet */
@media (max-width: 768px) {
  .hijri-section {
    padding: 65px 16px;
  }

  .hijri-card {
    padding: 28px 22px;
  }

  .hijri-months {
    grid-template-columns: repeat(2, minmax(0,1fr));
  }

  .calendar-grid {
    gap: 6px;
  }

  .calendar-day {
    min-height: 49px;
  }
}

/* Telefon */
@media (max-width: 480px) {
  .hijri-section {
    padding: 45px 12px;
  }

  .hijri-heading {
    margin-bottom: 25px;
  }

  .hijri-heading p {
    font-size: 12px;
  }

  .hijri-card {
    padding: 25px 13px;
    border-radius: 20px;
    background: rgba(18,39,29,.55);
    backdrop-filter: blur(18px);
  }

  .hijri-card h3 {
    font-size: 65px;
  }

  .hijri-calendar-header {
    flex-direction: column;
    align-items: stretch;
    gap: 18px;
  }

  .calendar-title {
    justify-content: center;
  }

  .hijri-navigation {
    justify-content: space-between;
  }

  .calendar-grid {
    gap: 4px;
  }

  .calendar-weekday {
    font-size: 10px;
  }

  .calendar-day {
    min-height: 42px;
    border-radius: 8px;
    font-size: 12px;
  }

  .hijri-months {
    grid-template-columns: repeat(2, minmax(0,1fr));
    gap: 7px;
  }

  .hijri-months button {
    padding: 11px 8px;
    gap: 7px;
    font-size: 11px;
  }

  .hijri-decoration {
    font-size: 75px;
  }
}

.gregorian-date {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 13px;
  margin-top: 22px;
  padding: 14px;
  border: 1px solid rgba(201,164,92,.2);
  border-radius: 14px;
  background: rgba(255,255,255,.035);
  color: #c9a45c;
}

.gregorian-date div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.gregorian-date span {
  font-size: 10px;
  letter-spacing: 2px;
}

.gregorian-date strong {
  color: #eee2c9;
  font-size: 14px;
  font-weight: 500;
}

.islamic-events {
  margin-top: 35px;
  padding-top: 25px;
  border-top: 1px solid rgba(201,164,92,.2);
}

.events-heading {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  color: #d8b56d;
}

.events-heading h3 {
  margin: 0;
  color: #f0dfbd;
  font-size: 18px;
}

.events-heading p {
  margin: 5px 0 0;
  color: #929d91;
  font-size: 12px;
}

.events-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0,1fr));
  gap: 10px;
}

.event-item {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 14px;
  border: 1px solid rgba(201,164,92,.16);
  border-radius: 13px;
  background: rgba(255,255,255,.035);
  transition: .25s;
}

.event-item:hover {
  border-color: rgba(201,164,92,.45);
  background: rgba(201,164,92,.08);
}

.event-date {
  min-width: 48px;
  text-align: center;
  color: #e5c47e;
  font-size: 22px;
  font-weight: 600;
}

.event-date span {
  display: block;
  color: #9ba493;
  font-size: 10px;
  font-weight: 400;
}

.event-info strong {
  color: #ead9b8;
  font-size: 13px;
}

.event-info p {
  margin: 5px 0 0;
  color: #939d91;
  font-size: 11px;
}

@media (max-width: 500px) {
  .events-list {
    grid-template-columns: 1fr;
  }
}

.calendar-day.event:not(.today) {
  border-color: rgba(201,164,92,.65);
  background: rgba(201,164,92,.09);
  color: #f0d69b;
}

.event-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #e4bd6d;
  box-shadow: 0 0 8px rgba(228,189,109,.8);
}

.calendar-day.today .event-dot {
  background: #183322;
}

.calendar-day {
  color: #f4ead4 !important;
  font-size: 15px;
  font-weight: 600;
}

.calendar-day span {
  position: relative;
  z-index: 2;
}

.calendar-day.today {
  color: #101811 !important;
}
</style>
