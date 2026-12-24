
<script setup>
import { RouterLink } from 'vue-router'
import {
  ArrowLeft,
  BookOpen,
  ScrollText,
  GraduationCap,
  PlayCircle
} from 'lucide-vue-next'
</script>

<template>
  <main class="tafsir-page">
    <header class="tafsir-header">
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

    <section class="tafsir-hero">
      <BookOpen :size="38" class="hero-icon" />
      <span class="eyebrow">ISLOM ILMLARI · QUR’ON</span>
      <h1>Tafsir ilmi</h1>
      <p>
        Qur’oni Karim oyatlarining ma’nolari,
        mazmuni va nozil bo‘lish hikmatlarini o‘rganish.
      </p>
    </section>

    <section class="tafsir-content">
      <article class="info-card">
        <span class="section-label">QUR’ON ILMLARI</span>
        <h2>Tafsir ilmi haqida</h2>
        <p>
          Tafsir ilmi Qur’oni Karim oyatlarining ma’nolarini
          tushuntirish, ularning mazmuni va nozil bo‘lish
          sabablarini o‘rganishga bag‘ishlangan ilm sohasidir.
        </p>
      </article>

      <div class="info-grid">
        <article class="info-card">
          <BookOpen :size="25" />
          <h3>Qur’on oyatlari</h3>
          <p>
            Oyatlarning mazmuni va ulardagi hidoyat
            saboqlarini o‘rganish.
          </p>
        </article>

        <article class="info-card">
          <ScrollText :size="25" />
          <h3>Tafsir asoslari</h3>
          <p>
            Tafsir, ta’vil, sababun nuzul va
            Qur’on ilmlariga kirish.
          </p>
        </article>

        <article class="info-card">
          <GraduationCap :size="25" />
          <h3>Mashhur mufassirlar</h3>
          <p>
            Imom Tabariy, Imom Qurtubiy va
            boshqa mufassirlarning ilmiy merosi.
          </p>
        </article>

        <article class="info-card">
          <BookOpen :size="25" />
          <h3>Tafsir manbalari</h3>
          <p>
            Mashhur tafsir asarlari va ulardan
            foydalanish haqida ma’lumot.
          </p>
        </article>
      </div>
      <a
  href="https://www.youtube.com/playlist?list=PLw7PTeE-Mn-I8I2NXraj-EptK_bKTUPt6"
  target="_blank"
  rel="noopener noreferrer"
  class="youtube-button"
>
  <PlayCircle :size="19" />
  YouTube’da ochish
</a>  
<div class="video-frame">
  <iframe
    src="https://www.youtube.com/embed?listType=playlist&list=PLw7PTeE-Mn-I8I2NXraj-EptK_bKTUPt6"
    title="AL HIDOYA — Tafsir darslari"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerpolicy="strict-origin-when-cross-origin"
    allowfullscreen
  ></iframe>
</div>
      <section class="playlist-card">
        <div class="playlist-heading">
          <div>
            <span class="section-label">VIDEO TA’LIM</span>
            <h2>Tafsir darslari</h2>
            <p>
              Qur’oni Karim tafsiriga oid video darslar
              shu bo‘limda joylashtiriladi.
            </p>
          </div>
          <PlayCircle :size="35" />
        </div>        
    </section>  
    </section>
    <footer class="tafsir-footer">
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
.tafsir-page {
  min-height: 100vh;
  background: #071c16;
  color: #edf5ef;
  padding-bottom: 45px;
}

.tafsir-header {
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

.tafsir-hero {
  text-align: center;
  padding: 65px 20px 45px;
}

.hero-icon {
  color: #c9a45c;
  margin-bottom: 20px;
}

.tafsir-hero h1 {
  font-size: clamp(36px, 6vw, 55px);
  margin: 12px 0;
}

.tafsir-hero p {
  color: #a9bdb2;
  max-width: 570px;
  margin: auto;
  line-height: 1.8;
}

.tafsir-content {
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

.video-placeholder {
  aspect-ratio: 16 / 9;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
  border: 1px solid #c9a45c60;
  border-radius: 12px;
  background: #091f18;
  color: #c9a45c;
}

.video-placeholder h3 {
  color: #f0d69e;
  margin: 15px 0 5px;
}

.video-placeholder p {
  margin: 0;
}

.tafsir-footer {
  text-align: center;
  color: #c9a45c;
  margin-top: 50px;
  letter-spacing: 2px;
}

.tafsir-footer p {
  color: #8da397;
  font-size: 13px;
  letter-spacing: 0;
}

@media (max-width: 600px) {
  .header-label {
    display: none;
  }

  .tafsir-header {
    padding: 0 18px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .info-card,
  .playlist-card {
    padding: 20px;
  }

  .tafsir-hero {
    padding-top: 45px;
  }
}


.youtube-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: fit-content;
  margin: 25px auto 20px;
  padding: 12px 20px;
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

.video-frame {
  width: 100%;
  max-width: 800px;
  aspect-ratio: 16 / 9;
  margin: 25px auto;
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

.video-frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
}
.video-wrapper {
  width: 100%;
  max-width: 850px;
  margin: 25px auto;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 16px;
}

.video-wrapper iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

</style>
