<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  UserRound,
  MapPin,
  BookOpen,
  Save
} from 'lucide-vue-next'
import { getUzbekistanLocations } from '../data/locations.js'

const name = ref('')
const email = ref('')
const region = ref('')
const district = ref('')
const reciter = ref('')

const locations = ref([])
const districts = ref([])
const allDistricts = ref([])

async function loadLocations() {
  try {
    const result = await getUzbekistanLocations()

    locations.value = result.province || []
    allDistricts.value = result.district || []

    if (region.value) {
      updateDistricts()
    }
  } catch (error) {
    console.error('Hududlarni yuklashda xatolik:', error)
  }
}

function updateDistricts() {
  districts.value = allDistricts.value.filter(
    item => String(item.parent_id) === String(region.value)
  )

  if (
    !districts.value.some(
      item => String(item.id) === String(district.value)
    )
  ) {
    district.value = ''
  }
}

const reciters = [
  { id: 'abdulbasit', name: 'Shayx Abdulbasit Abdussamad' },
  { id: 'afasy', name: 'Shayx Mishari Rashid Al-Afasy' },
  { id: 'maher', name: 'Shayx Maher Al-Muaiqly' },
  { id: 'sudais', name: 'Shayx Abdurahmon Sudays' },
  { id: 'luhaidan', name: 'Shayx Muhammad Luhaidan' },
  { id: 'ayyub', name: 'Shayx Muhammad Ayyub' },
  { id: 'shuraim', name: 'Shayx Saud Al-Shuraim' },
  { id: 'yasser', name: 'Shayx Yasser Al-Dosari' },
  { id: 'ahmad', name: 'Shayx Ahmad bin Talib' },
  { id: 'nasser', name: 'Shayx Nasser Al-Qatami' },
  { id: 'khalid', name: 'Shayx Xolid bin Jalil' },
  { id: 'badr', name: 'Shayx Badr Al-Turki' }
]

onMounted(async () => {
  try {
    const saved = JSON.parse(
      localStorage.getItem('alHidoyaProfile') || '{}'
    )

    name.value = saved.name || ''
    email.value = saved.email || ''
    reciter.value = saved.reciter || ''

    // Viloyat va tumanlarni yuklash
    await loadLocations()

    // Saqlangan viloyatni tiklash
    const savedRegion = locations.value.find(item =>
      String(item.id) === String(saved.region) ||
      item.name_local === saved.region
    )

    if (savedRegion) {
      region.value = savedRegion.id
      updateDistricts()

      // Saqlangan tumanni tiklash
      const savedDistrict = districts.value.find(item =>
        String(item.id) === String(saved.district) ||
        item.name_local === saved.district
      )

      if (savedDistrict) {
        district.value = savedDistrict.id
      }
    }
  } catch (error) {
    console.error('Profilni yuklashda xatolik:', error)
  }
})

function saveProfile() {
  const selectedRegion = locations.value.find(
    item => String(item.id) === String(region.value)
  )

  const selectedDistrict = districts.value.find(
    item => String(item.id) === String(district.value)
  )

  localStorage.setItem('alHidoyaProfile', JSON.stringify({
    name: name.value,
    email: email.value,
    region: selectedRegion?.name_local || '',
    district: selectedDistrict?.name_local || '',
    reciter: reciter.value
  }))

  alert('Profil ma’lumotlari saqlandi!')
}
</script>

<template>
  <main class="account-page">
    <header class="account-header">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="18" />
        Bosh sahifa
      </RouterLink>
      <div class="logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL HIDOYA</div>
      <span class="header-label">SHAXSIY AKKAUNT</span>
    </header>

    <section class="account-hero">
      <UserRound :size="40" />
      <span class="eyebrow">SHAXSIY KABINET</span>
      <h1>Mening profilim</h1>
      <p>Shaxsiy ma’lumotlaringiz va doimiy tanlovlaringiz.</p>
    </section>

    <form class="account-card" @submit.prevent="saveProfile">
      <h2>Shaxsiy ma’lumotlar</h2>

      <label>Ismingiz</label>
      <input v-model="name" placeholder="Ismingizni kiriting" />

      <label>Email</label>
      <input v-model="email" type="email" placeholder="Email manzilingiz" />

      <div class="section-title">
        <MapPin :size="21" />
        <h2>Doimiy manzil</h2>
      </div>

      <label>Viloyat</label>
<select v-model="region" @change="updateDistricts" required>
  <option value="">Viloyatni tanlang</option>

  <option
    v-for="item in locations"
    :key="item.id"
    :value="item.id"
  >
    {{ item.name_local }}
  </option>
</select>

<label>Tuman yoki shahar</label>
<select v-model="district" required :disabled="!region">
  <option value="">Tumanni tanlang</option>

  <option
    v-for="item in districts"
    :key="item.id"
    :value="item.id"
  >
    {{ item.name_local }}
  </option>
</select>

      <div class="section-title">
        <BookOpen :size="21" />
        <h2>Sevimli qori</h2>
      </div>

      <label>Qorini tanlang</label>
      <select v-model="reciter">
  <option value="">Qorini tanlang</option>

  <option
    v-for="item in reciters"
    :key="item.id"
    :value="item.id"
  >
    {{ item.name }}
  </option>
</select>

      <button type="submit">
        <Save :size="18" />
        O‘zgarishlarni saqlash
      </button>
    </form>

    <footer class="account-footer">
      <svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL HIDOYA
      <p>Ilm — qalb ziyosi.</p>
    </footer>
  </main>
</template>

<style scoped>
.account-page {
  min-height: 100vh;
  padding-bottom: 40px;
  background: #071c16;
  color: #edf5ef;
}

.account-header {
  height: 76px;
  padding: 0 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #091f18;
  border-bottom: 1px solid #c9a45c30;
}

.back-link {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #c9a45c;
  text-decoration: none;
}

.logo {
  color: #c9a45c;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: 2px;
}

.header-label,
.eyebrow {
  color: #c9a45c;
  font-size: 11px;
  letter-spacing: 2px;
}

.account-hero {
  text-align: center;
  padding: 45px 20px 30px;
  color: #c9a45c;
}

.account-hero h1 {
  color: #f0d69e;
  font-size: clamp(32px, 5vw, 46px);
  margin: 12px 0;
}

.account-hero p {
  color: #a9bdb2;
}

.account-card {
  max-width: 650px;
  margin: auto;
  padding: 30px;
  background: #0d281f;
  border: 1px solid #c9a45c35;
  border-radius: 16px;
}

.account-card h2 {
  color: #f0d69e;
  font-size: 19px;
}

.account-card label {
  display: block;
  margin: 20px 0 8px;
  color: #c9a45c;
  font-size: 14px;
}

.account-card input,
.account-card select {
  width: 100%;
  padding: 13px;
  border: 1px solid #c9a45c45;
  border-radius: 9px;
  background: #091f18;
  color: #edf5ef;
  outline: none;
}

.account-card input:focus,
.account-card select:focus {
  border-color: #c9a45c;
}

.account-card option {
  background: #091f18;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  color: #c9a45c;
}

.section-title h2 {
  margin: 0;
}

.account-card button {
  width: 100%;
  margin-top: 30px;
  padding: 14px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  border: none;
  border-radius: 9px;
  background: #c9a45c;
  color: #071c16;
  font-weight: 700;
  cursor: pointer;
}

.account-footer {
  margin-top: 45px;
  text-align: center;
  color: #c9a45c;
  letter-spacing: 2px;
}

.account-footer p {
  color: #8da397;
  font-size: 13px;
  letter-spacing: 0;
}

@media (max-width: 600px) {
  .account-header {
    padding: 0 15px;
  }

  .header-label {
    display: none;
  }

  .account-card {
    margin: 0 15px;
    padding: 22px;
  }
}
</style>