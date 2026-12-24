
<script setup>
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  BookOpen,
  Moon,
  Star,
  Heart,
  Scale,
  Landmark
} from 'lucide-vue-next'

const articles = [
  {
    
    icon: Star,
    category: 'E’TIQOD',
    title: 'Aqida',
    link: '/aqida',
    description: 'Islom e’tiqodi, iymon asoslari va musulmonning ishonchi.',
    content: [
      'Iymonning olti sharti',
      'Allohga iymon',
      'Payg‘ambarlarga iymon',
      'Oxirat kuniga iymon'
      
    ]
  },
  
{
  icon: Scale,
  category: 'SHARIAT HUKMLARI',
  title: 'Fiqh',
  link: '/fiqh',
  description: 'Ibodatlar va kundalik hayotga oid fiqhiy masalalar.',
  content: [
    'Tahorat va poklik',
    'Namoz va ro‘za',
    'Zakot va haj',
    'Kundalik hayot fiqhi'
  ]
},

  {
  icon: BookOpen,
  category: 'PAYG‘AMBAR HADISLARI',
  title: 'Hadis ilmi',
  link: '/hadis',
  description: 'Rasululloh ﷺ hadislarini o‘rganish va ularning mazmuni.',
  content: [
    'Hadis ilmi asoslari',
    'Hadislarning turlari',
    'Hadis rivoyati va roviylar',
    'Mashhur hadis to‘plamlari'
  ]
},
  {
  icon: BookOpen,
  category: 'QUR’ON ILMLARI',
  title: 'Tafsir',
  link: '/tafsir',
  description: 'Qur’oni Karim oyatlari tafsiri va mazmunini o‘rganish.',
  content: [
    'Tafsir ilmi asoslari',
    'Qur’on oyatlarining sharhi',
    'Mashhur mufassirlar',
    'Tafsir manbalari'
  ]
},
] 
</script>


<template>
  <main class="knowledge-page">
    <header class="knowledge-header">
      <RouterLink to="/" class="back-link">
        <ArrowLeft :size="17" />
        Bosh sahifa
      </RouterLink>

      <div class="knowledge-logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL <strong>HIDOYA</strong></div>
    </header>

    <section class="knowledge-hero">
      <span>ILM VA MA'RIFAT</span>
<h1>Islomiy bilimlar</h1>
<p>Islom dini, ibodat va go‘zal axloq haqida foydali ma'lumotlar.</p>
    </section>

    <section class="knowledge-container">
  <div class="knowledge-grid">
    <RouterLink
      v-for="article in articles"
      :key="article.title"
      :to="article.link || '/knowledge'"
      class="knowledge-card"
      :class="{ 'card-disabled': !article.link }"
    >
      <div class="knowledge-icon">
        <component :is="article.icon" :size="23" />
      </div>

      <span class="category">{{ article.category }}</span>
      <h2>{{ article.title }}</h2>
      <p>{{ article.description }}</p>

      <ul>
        <li v-for="item in article.content" :key="item">
          {{ item }}
        </li>
      </ul>
    </RouterLink>
  </div>
</section>

    <footer class="knowledge-footer">
      © 2026 Al Hidoya. Barcha huquqlar himoyalangan.
    </footer>
  </main>
</template>

<style scoped>
.knowledge-page {
  min-height: 100vh;
  padding-bottom: 30px;
  color: #edf5ef;
  background: #071c16;
}

.knowledge-header {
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

.knowledge-logo {
  font-size: 19px;
  letter-spacing: 1.5px;
}

.knowledge-logo strong {
  color: #c9a45c;
}

.knowledge-hero {
  padding: 75px 20px 55px;
  text-align: center;
  background: radial-gradient(ellipse at center, rgba(35,100,67,.2), transparent 70%);
}

.knowledge-hero span {
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 3px;
}

.knowledge-hero h1 {
  margin-top: 17px;
  font-size: clamp(32px,5vw,48px);
}

.knowledge-hero p {
  margin-top: 13px;
  color: #91a99a;
  font-size: 13px;
}

.knowledge-container {
  width: 90%;
  max-width: 1100px;
  margin: 0 auto 55px;
  display: block;
}

.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
}

.knowledge-card {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.knowledge-card {
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 28px;
  border: 1px solid rgba(255,255,255,.09);
  border-radius: 19px;
  background: rgba(255,255,255,.04);
  color: inherit;
  text-decoration: none;
}

.knowledge-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #c9a45c;
  background: rgba(201,164,92,.12);
}

.category {
  display: block;
  margin-top: 22px;
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 2px;
}

.knowledge-card h2 {
  margin-top: 12px;
  font-size: 21px;
}

.knowledge-card > p {
  margin-top: 10px;
  color: #91a99a;
  font-size: 13px;
  line-height: 1.8;
}

.knowledge-card ul {
  margin-top: 20px;
  padding-left: 20px;
  color: #c3d1c7;
  font-size: 13px;
  line-height: 2;
}

.knowledge-footer {
  padding: 25px;
  color: #829488;
  font-size: 11px;
  text-align: center;
  border-top: 1px solid rgba(255,255,255,.07);
}

@media (max-width: 700px) {
  .knowledge-container {
    width: 94%;
  }

  .knowledge-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }

  .knowledge-card {
    padding: 15px 12px;
    border-radius: 15px;
  }

  .knowledge-icon {
    width: 40px;
    height: 40px;
  }

  .category {
    font-size: 8px;
    letter-spacing: 1px;
    margin-top: 15px;
  }

  .knowledge-card h2 {
    font-size: 17px;
  }

  .knowledge-card > p {
    font-size: 11px;
    line-height: 1.6;
  }

  .knowledge-card ul {
    padding-left: 15px;
    font-size: 10px;
    line-height: 1.8;
  }

  .knowledge-hero {
    padding: 55px 20px 40px;
  }
}

  .knowledge-hero {
    padding: 55px 20px 40px;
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

.dhikr-logo,
.dhikr-logo strong {
  color: #c9a45c !important;
}

.knowledge-logo,
.knowledge-logo strong {
  color: #c9a45c !important;
}

.knowledge-card {
  display: block;
  color: inherit;
  text-decoration: none;
  transition: .3s ease;
}

.knowledge-card:not(.card-disabled):hover {
  transform: translateY(-5px);
  border-color: rgba(201,164,92,.5);
}

.card-disabled {
  cursor: default;
}
</style>
