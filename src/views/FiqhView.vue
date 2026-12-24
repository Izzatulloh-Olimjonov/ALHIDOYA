
<script setup>
import { RouterLink } from 'vue-router'
import { ArrowLeft, BookOpen, PlayCircle } from 'lucide-vue-next'

const playlistId = 'PLys356tU5j5R-8EkvPdDq23lb5YuBqNCp'
const playlistUrl = `https://www.youtube.com/playlist?list=${playlistId}`
const embedUrl = `https://www.youtube.com/embed/videoseries?list=${playlistId}`
</script>

<template>
  <div class="fiqh-page">
    <header class="fiqh-header">
      <RouterLink to="/knowledge" class="back-link">
        <ArrowLeft :size="19" />
        <span>Orqaga</span>
      </RouterLink>

      <RouterLink to="/" class="logo">
        <span class="logo-mark"><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg></span>
        AL HIDOYA
      </RouterLink>

      <div class="header-label">ILM MASKANI</div>
    </header>

    <main class="fiqh-container">
      <section class="fiqh-hero">
        <div class="hero-icon">
          <BookOpen :size="29" />
        </div>

        <div>
          <span class="eyebrow">ISLOM HUQUQI · HIDOYA</span>
          <h1>Fiqh saboqlari</h1>
          <p>Burhoniddin Marg‘inoniy asari asosida fiqh darslari</p>

          <div class="course-stats">
            <span><PlayCircle :size="15" /> Video darslar</span>
            <span><BookOpen :size="15" /> Islom uz</span>
          </div>
        </div>
      </section>

<a
  href="https://www.youtube.com/playlist?list=PLys356tU5j5R-8EkvPdDq23lb5YuBqNCp"
  target="_blank"
  rel="noopener noreferrer"
  class="youtube-button"
>
  <PlayCircle :size="19" />
  YouTube’da ochish
</a>

      <section class="playlist-card">
        <div class="playlist-heading">
          <div>
            <span class="eyebrow">ISLOM UZ · YOUTUBE</span>
            <h2>Hidoya — Fiqh saboqlari</h2>
            <p>
              Burhoniddin Marg‘inoniy asariga bag‘ishlangan
              video darslar to‘plami.
            </p>
          </div>

          <div class="playlist-icon">
            <PlayCircle :size="30" />
          </div>
        </div>

        <div class="video-frame">
          <iframe
            :src="embedUrl"
            title="Hidoya — Fiqh saboqlari"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>

        <div class="video-source">
          <span>
            <PlayCircle :size="16" />
            Islom uz — Hidoya
          </span>

          <a
            :href="playlistUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            YouTube’da ochish ↗
          </a>
        </div>

        <div class="lesson-note">
          <BookOpen :size="21" />
          <div>
            <strong>Darslar haqida</strong>
            <p>
              Barcha video darslar Islom uz YouTube
              kanalidagi asl playlist orqali namoyish etiladi.
              Kerakli darsni video oynasidagi playlist ro‘yxatidan tanlang.
            </p>
          </div>
        </div>
      </section>

      <footer class="fiqh-footer">
        <span><svg class="logo-symbol" viewBox="16 16 68 68" width="1em" height="1em"
     fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
  <rect x="28" y="28" width="44" height="44" />
  <rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" />
  <circle cx="50" cy="50" r="7" />
</svg> AL HIDOYA</span>
        <p>Ilm — qalb ziyosi.</p>
      </footer>
    </main>
  </div>
</template>

<style scoped>
.fiqh-page {
  min-height: 100vh;
  background: #071c16;
  color: #edf5ef;
  font-family: Inter, sans-serif;
}

.fiqh-header {
  height: 76px;
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(201,164,92,.18);
  background: #091f18;
}

.back-link,
.logo {
  display: flex;
  align-items: center;
  gap: 9px;
  color: #d8e3da;
  text-decoration: none;
}

.back-link {
  font-size: 14px;
}

.back-link:hover {
  color: #c9a45c;
}

.logo {
  font-family: Georgia, serif;
  font-size: 21px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #e4c47e;
}

.logo-mark {
  font-size: 27px;
}

.header-label,
.eyebrow {
  color: #c9a45c;
  font-size: 10px;
  letter-spacing: 2px;
  font-weight: 700;
}

.fiqh-container {
  max-width: 1050px;
  margin: auto;
  padding: 42px 25px 25px;
}

.fiqh-hero {
  display: flex;
  align-items: center;
  gap: 22px;
  margin-bottom: 30px;
}

.hero-icon {
  width: 66px;
  height: 66px;
  flex: 0 0 66px;
  display: grid;
  place-items: center;
  color: #d6b66e;
  background: rgba(201,164,92,.1);
  border: 1px solid rgba(201,164,92,.35);
  border-radius: 17px;
}

.fiqh-hero h1 {
  margin: 8px 0;
  color: #f0d18d;
  font-family: Georgia, serif;
  font-size: clamp(28px, 4vw, 39px);
}

.fiqh-hero p {
  color: #a9bcb0;
  margin: 0 0 12px;
  font-size: 14px;
}

.course-stats {
  display: flex;
  gap: 19px;
  color: #c1cfc5;
  font-size: 12px;
}

.course-stats span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.playlist-card {
  padding: 25px;
  background: #0d281f;
  border: 1px solid rgba(201,164,92,.19);
  border-radius: 16px;
}

.playlist-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 22px;
}

.playlist-heading h2 {
  margin: 9px 0;
  color: #f0d18d;
  font-family: Georgia, serif;
  font-size: clamp(21px, 3vw, 28px);
}

.playlist-heading p {
  margin: 0;
  color: #a9bcb0;
  font-size: 13px;
  line-height: 1.7;
}

.playlist-icon {
  width: 57px;
  height: 57px;
  flex: 0 0 57px;
  display: grid;
  place-items: center;
  color: #d6b66e;
  background: rgba(201,164,92,.1);
  border: 1px solid rgba(201,164,92,.25);
  border-radius: 14px;
}

.video-frame {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 12px;
  background: #020907;
  border: 1px solid rgba(201,164,92,.25);
}

.video-frame iframe {
  width: 100%;
  height: 100%;
  display: block;
  border: 0;
}

.video-source {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 15px 2px 20px;
  color: #a9bcb0;
  font-size: 12px;
}

.video-source span {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.video-source a {
  color: #d9bb79;
  text-decoration: none;
}

.video-source a:hover {
  color: #f3d99e;
}

.lesson-note {
  display: flex;
  gap: 13px;
  padding: 18px;
  color: #d9bb79;
  background: rgba(201,164,92,.07);
  border: 1px solid rgba(201,164,92,.18);
  border-radius: 11px;
}

.lesson-note svg {
  flex: 0 0 auto;
}

.lesson-note strong {
  font-size: 14px;
}

.lesson-note p {
  margin: 7px 0 0;
  color: #b4c4b9;
  font-size: 13px;
  line-height: 1.7;
}

.fiqh-footer {
  text-align: center;
  padding: 35px 10px 15px;
  color: #8fa397;
  font-size: 12px;
}

.fiqh-footer span {
  color: #c9a45c;
  letter-spacing: 3px;
  font-family: Georgia, serif;
  font-weight: 700;
}

@media (max-width: 520px) {
  .fiqh-header {
    height: 65px;
    padding: 0 15px;
  }

  .header-label {
    display: none;
  }

  .logo {
    font-size: 17px;
  }

  .fiqh-container {
    padding: 27px 13px;
  }

  .fiqh-hero {
    gap: 13px;
    align-items: flex-start;
  }

  .hero-icon {
    width: 49px;
    height: 49px;
    flex-basis: 49px;
  }

  .fiqh-hero p {
    font-size: 12px;
    line-height: 1.6;
  }

  .course-stats {
    flex-wrap: wrap;
    gap: 10px;
  }

  .playlist-card {
    padding: 15px 12px;
  }

  .playlist-icon {
    width: 43px;
    height: 43px;
    flex-basis: 43px;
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
