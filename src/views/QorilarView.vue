
<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Search, Play, BookOpen } from 'lucide-vue-next'

const search = ref('')

const qorilar = [
  { id: 1, name: 'Abdulbasit Abdussamad', country: 'Misr', description: 'Mashhur Qur’on qorisi, mujawwad va murattal qiroatlari bilan tanilgan.' },
  { id: 2, name: 'Mishari Rashid Al-Afasy', country: 'Quvayt', description: 'Qur’on tilovati va nashidlari bilan tanilgan qori.' },
  { id: 3, name: 'Maher Al-Muaiqly', country: 'Saudiya Arabistoni', description: 'Masjidul Harom imomlaridan va Qur’on qorisi.' },
  { id: 4, name: 'Abdurahmon Sudays', country: 'Saudiya Arabistoni', description: 'Masjidul Harom imomi va Qur’on qorisi.' },
  { id: 5, name: 'Muhammad Luhaidan', country: 'Saudiya Arabistoni', description: 'Qur’on tilovati bilan tanilgan qori.' },
  { id: 6, name: 'Muhammad Ayyub', country: 'Saudiya Arabistoni', description: 'Madina Masjid Nabaviy imomlaridan bo‘lgan mashhur qori.' },
  { id: 7, name: 'Saud Al-Shuraim', country: 'Saudiya Arabistoni', description: 'Masjidul Haromning sobiq imomlaridan va Qur’on qorisi.' },
  { id: 8, name: 'Yasser Al-Dosari', country: 'Saudiya Arabistoni', description: 'Masjidul Harom imomi va Qur’on qorisi.' }
]

const filteredQorilar = computed(() =>
  qorilar.filter(qori =>
    qori.name.toLowerCase().includes(search.value.toLowerCase())
  )
)
</script>

<template>
  <main class="qorilar-page">
    <header class="qorilar-header">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="17" />
        Bosh sahifa
      </RouterLink>
      <div class="qorilar-logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL <strong>HIDOYA</strong></div>
    </header>

    <section class="qorilar-hero">
      <span>QUR’ON TILOVATI</span>
      <h1>Qorilar</h1>
      <p>Dunyo bo‘ylab tanilgan Qur’on qorilari va ularning tilovatlari.</p>
    </section>

    <section class="qorilar-container">
      <div class="search-box">
        <Search :size="19" />
        <input v-model="search" placeholder="Qori ismini qidiring..." />
      </div>

      <div class="qorilar-grid">
        <article
          v-for="qori in filteredQorilar"
          :key="qori.id"
          class="qori-card"
        >
          <div class="qori-avatar">
            <BookOpen :size="32" />
          </div>

          <span class="qori-country">{{ qori.country }}</span>
          <h2>{{ qori.name }}</h2>
          <p>{{ qori.description }}</p>

          <button class="listen-button" disabled>
            <Play :size="17" />
            Tilovatlar tez orada
          </button>
        </article>
      </div>

      <p v-if="filteredQorilar.length === 0" class="empty-message">
        Bu ism bo‘yicha qori topilmadi.
      </p>
    </section>

    <footer class="qorilar-footer">
      © 2026 Al Hidoya. Barcha huquqlar himoyalangan.
    </footer>
  </main>
</template>

<style scoped>
.qorilar-page {
  min-height: 100vh;
  padding-bottom: 30px;
  color: #edf5ef;
  background: #071c16;
}

.qorilar-header {
  height: 72px;
  padding: 0 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.qorilar-logo,
.qorilar-logo strong {
  color: #c9a45c;
  font-size: 19px;
  letter-spacing: 1.5px;
}

.qorilar-hero {
  padding: 70px 20px 45px;
  text-align: center;
  background: radial-gradient(ellipse at center, rgba(35,100,67,.2), transparent 70%);
}

.qorilar-hero span {
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 3px;
}

.qorilar-hero h1 {
  margin-top: 17px;
  font-size: clamp(32px,5vw,46px);
}

.qorilar-hero p {
  margin-top: 13px;
  color: #91a99a;
  font-size: 13px;
}

.qorilar-container {
  width: min(1100px,90%);
  margin: 0 auto 55px;
}

.search-box {
  max-width: 450px;
  margin: 0 auto 30px;
  padding: 13px 17px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #c9a45c;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 13px;
  background: rgba(255,255,255,.04);
}

.search-box input {
  width: 100%;
  color: #edf5ef;
  background: transparent;
  border: none;
  outline: none;
}

.search-box input::placeholder {
  color: #829488;
}

.qorilar-grid {
  display: grid;
  grid-template-columns: repeat(3,1fr);
  gap: 18px;
}

.qori-card {
  padding: 25px;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 19px;
  background: rgba(255,255,255,.04);
  transition: .25s;
}

.qori-card:hover {
  transform: translateY(-4px);
  border-color: rgba(201,164,92,.4);
}

.qori-avatar {
  width: 55px;
  height: 55px;
  display: grid;
  place-items: center;
  color: #c9a45c;
  border-radius: 16px;
  background: rgba(201,164,92,.12);
}

.qori-country {
  display: block;
  margin-top: 20px;
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 1.5px;
}

.qori-card h2 {
  margin-top: 10px;
  font-size: 19px;
}

.qori-card p {
  min-height: 65px;
  margin-top: 10px;
  color: #91a99a;
  font-size: 12px;
  line-height: 1.8;
}

.listen-button {
  width: 100%;
  margin-top: 18px;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: #c9a45c;
  border: 1px solid rgba(201,164,92,.4);
  border-radius: 11px;
  background: rgba(201,164,92,.08);
  cursor: not-allowed;
  opacity: .7;
}

.empty-message {
  color: #91a99a;
  text-align: center;
}

.qorilar-footer {
  padding: 25px;
  color: #829488;
  font-size: 11px;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.07);
}

@media(max-width:850px) {
  .qorilar-grid {
    grid-template-columns: repeat(2,1fr);
  }
}

@media(max-width:550px) {
  .qorilar-grid {
    grid-template-columns: 1fr;
  }
}
</style>
