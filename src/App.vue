
<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Home,
  BookOpen,
  GraduationCap,
  Heart,
  Compass,
  UserRound
} from 'lucide-vue-next'

const loading = ref(true)

const navigation = [
  { name: 'Bosh sahifa', href: '/', icon: Home },
  { name: 'Qur’on', href: '/quran', icon: BookOpen },
  { name: 'Ilmlar', href: '/knowledge', icon: GraduationCap },
  { name: 'Zikr', href: '/dhikr', icon: Heart },
  { name: 'Qibla', href: '/qibla', icon: Compass },
  { name: 'Hisob', href: '/account', icon: UserRound }
]

onMounted(() => {
  const hideLoader = () => {
    loading.value = false
  }

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, 500)
  } else {
    window.addEventListener('load', () => {
      setTimeout(hideLoader, 500)
    }, { once: true })
  }
})
</script>

<template>
  <transition name="loader-fade">
    <div v-if="loading" class="page-loader">
      <div class="loader-content">
        <svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg>

        <h1>AL HIDOYA</h1>

        <p>ILM · IYMON · HIDOYAT</p>

        <div class="loader-line">
          <span></span>
        </div>

        <small>Sahifa yuklanmoqda...</small>
      </div>
    </div>
  </transition>

  <router-view />

  <nav class="mobile-bottom-nav" aria-label="Mobil navigatsiya">
    <RouterLink
      v-for="item in navigation"
      :key="item.href"
      :to="item.href"
      :class="{ active: $route.path === item.href }"
    >
      <component :is="item.icon" :size="21" :stroke-width="1.7" />
      <span>{{ item.name }}</span>
    </RouterLink>
  </nav>
</template>

<style>
.page-loader {
  position: fixed;
  inset: 0;
  z-index: 2147483647;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(circle at center, #123529 0%, #071c16 55%, #050e0b 100%);
}

.loader-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.loader-emblem {
  color: #c9a45c;
  font-size: 55px;
  margin-bottom: 12px;
  animation: emblem-glow 2s ease-in-out infinite;
}

.loader-content h1 {
  color: #e4c47f;
  font-family: Georgia, serif;
  font-size: 30px;
  letter-spacing: 7px;
  margin: 0;
}

.loader-content p {
  color: #91a99a;
  font-size: 10px;
  letter-spacing: 4px;
  margin: 13px 0 30px;
}

.loader-line {
  width: 155px;
  height: 2px;
  background: rgba(201, 164, 92, .18);
  overflow: hidden;
  border-radius: 10px;
}

.loader-line span {
  display: block;
  width: 45%;
  height: 100%;
  background: #c9a45c;
  animation: loader-progress 1.2s ease-in-out infinite;
}

.loader-content small {
  color: #91a99a;
  font-size: 11px;
  margin-top: 17px;
  letter-spacing: 1px;
}

.loader-fade-leave-active {
  transition: opacity .5s ease, visibility .5s ease;
}

.loader-fade-leave-to {
  opacity: 0;
  visibility: hidden;
}

@keyframes loader-progress {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(240%); }
}

@keyframes emblem-glow {
  0%, 100% { opacity: .65; transform: scale(.96); }
  50% { opacity: 1; transform: scale(1.06); }
}

.mobile-bottom-nav {
  display: none;
}

@media (max-width: 650px) {
  body {
    padding-bottom: 78px !important;
  }

  .mobile-bottom-nav {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2147483647;
    display: flex;
    align-items: center;
    justify-content: space-around;
    min-height: 65px;
    padding: 8px 5px calc(8px + env(safe-area-inset-bottom));
    background: rgba(7, 28, 22, .97);
    backdrop-filter: blur(25px);
    border-top: 1px solid rgba(201, 164, 92, .25);
    box-shadow: 0 -8px 30px rgba(0, 0, 0, .22);
  }

  .mobile-bottom-nav a {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #91a99a;
    text-decoration: none;
    min-height: 48px;
  }

  .mobile-bottom-nav a span {
    display: none;
  }

  .mobile-bottom-nav a svg {
    width: 23px;
    height: 23px;
  }

  .mobile-bottom-nav a.active {
    color: #c9a45c;
  }

  .mobile-bottom-nav a.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    width: 22px;
    height: 2px;
    border-radius: 10px;
    background: #c9a45c;
  }
}

html,
body,
#app {
  min-height: 100%;
  margin: 0;
}

#app {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

#app > * {
  flex: 1;
}
</style>
