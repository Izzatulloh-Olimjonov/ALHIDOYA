
<script setup>
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  BookOpen,
  PlayCircle
} from 'lucide-vue-next'

const playlistId = 'PLS7wAZ_OMxh0'
</script>

<template>
  <main class="hadis-page">
    <header class="hadis-header">
      <RouterLink to="/knowledge" class="back-link">
        <ArrowLeft :size="18" />
        Orqaga
      </RouterLink>

      <div class="logo"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL HIDOYA</div>
      <span class="header-label">ILM MASKANI</span>
    </header>

    <section class="hadis-hero">
      <div class="hero-icon">
        <BookOpen :size="34" />
      </div>

      <span class="eyebrow">ISLOM ILMLARI · HADIS</span>
      <h1>Hadis ilmi</h1>
      <p>
        Payg‘ambarimiz Muhammad ﷺ hadislarini
        o‘rganish va ularning mazmunini anglash.
      </p>
    </section>

    <section class="hadis-content">
      <div class="info-card">
        <span class="section-label">BILIM OLAMIGA MARHAMAT</span>
        <h2>Hadis ilmi haqida</h2>
        <p>
          Hadis ilmi — Rasululloh ﷺ ning so‘zlari,
          amallari va taqrirlarini o‘rganuvchi
          islomiy ilm sohasidir.
        </p>
      </div>

      <div class="info-grid">
        <article class="info-card">
          <BookOpen />
          <h3>Hadis turlari</h3>
          <p>Sahih, hasan va zaif hadislar haqida tushuncha.</p>
        </article>

        <article class="info-card">
          <BookOpen />
          <h3>Hadis asoslari</h3>
          <p>Sanad, matn va roviy tushunchalarini o‘rganish.</p>
        </article>
      </div>

      <section class="playlist-card">
        <div class="playlist-heading">
          <div>
            <span class="section-label">VIDEO TA’LIM</span>
            <h2>Hadis darslari</h2>
            <p>Ushbu playlist orqali darslarni ketma-ket tomosha qiling.</p>
          </div>
          <PlayCircle :size="34" />
        </div>


<a
  :href="`https://www.youtube.com/playlist?list=${playlistId}`"
  target="_blank"
  rel="noopener noreferrer"
  class="youtube-button"
>
  <PlayCircle :size="19" />
  YouTube’da ochish
</a>


        <div class="video-frame">
          <iframe
            :src="`https://www.youtube.com/embed/videoseries?list=${playlistId}`"
            title="AL HIDOYA — Hadis darslari"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
      </section>
    </section>

    <footer class="hadis-footer">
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
.hadis-page {
  min-height: 100vh;
  background: #071c16;
  color: #edf5ef;
  padding-bottom: 45px;
}

.hadis-header {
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
.eyebrow,
.section-label {
  color: #c9a45c;
  font-size: 11px;
  letter-spacing: 2px;
}

.hadis-hero {
  text-align: center;
  padding: 65px 20px 45px;
}

.hero-icon {
  color: #c9a45c;
  margin-bottom: 20px;
}

.hadis-hero h1 {
  font-size: clamp(36px, 6vw, 55px);
  margin: 12px 0;
}

.hadis-hero p {
  color: #a9bdb2;
  max-width: 570px;
  margin: auto;
  line-height: 1.8;
}

.hadis-content {
  max-width: 1050px;
  margin: auto;
  padding: 0 22px;
}

.info-card,
.playlist-card {
  background: #0d281f;
  border: 1px solid #c9a45c35;
  border-radius: 16px;
  padding: 28px;
}

.info-card h2,
.playlist-card h2 {
  color: #f0d69e;
  margin: 12px 0;
}

.info-card p,
.playlist-card p {
  color: #a9bdb2;
  line-height: 1.8;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin: 20px 0;
}

.info-grid article > svg {
  color: #c9a45c;
}

.info-grid h3 {
  color: #f0d69e;
}

.playlist-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 22px;
}

.playlist-heading > svg {
  color: #c9a45c;
  flex-shrink: 0;
}

.video-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border: 1px solid #c9a45c60;
  border-radius: 12px;
  background: #000;
}

.video-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.hadis-footer {
  text-align: center;
  color: #c9a45c;
  margin-top: 50px;
  letter-spacing: 2px;
}

.hadis-footer p {
  color: #8da397;
  font-size: 13px;
  letter-spacing: 0;
}

@media (max-width: 600px) {
  .header-label {
    display: none;
  }

  .hadis-header {
    padding: 0 18px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .info-card,
  .playlist-card {
    padding: 20px;
  }

  .hadis-hero {
    padding-top: 45px;
  }
}


.youtube-button {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 12px 20px;
  margin-bottom: 20px;
  border-radius: 9px;
  background: #c9a45c;
  color: #071c16;
  text-decoration: none;
  font-weight: 700;
  transition: 0.25s;
}

.youtube-button:hover {
  background: #e0bd78;
  transform: translateY(-2px);
}

</style>
