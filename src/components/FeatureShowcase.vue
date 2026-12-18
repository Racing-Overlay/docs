<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { features, moreWidgetIds, type Feature } from '../data/features'
import { widgets, type Widget } from '../data/widgets'

const emit = defineEmits<{ select: [widgetId: string] }>()

const baseUrl = import.meta.env.BASE_URL
const srcFor = (file: string) => baseUrl + file.replace(/^\//, '')
const isVideo = (file: string) => /\.(mp4|webm)$/i.test(file)

const widgetById = (id: string): Widget | undefined => widgets.find(w => w.id === id)
const isWidget = (w: Widget | undefined): w is Widget => !!w

interface Card extends Feature {
  linked: Widget[]
  mediaFiles: string[]
}
const cards: Card[] = features.map(f => {
  const linked = (f.widgetIds ?? []).map(widgetById).filter(isWidget)
  const mediaFiles = f.media ?? linked.map(w => w.video ?? w.preview).filter((m): m is string => !!m)
  return { ...f, linked, mediaFiles, pro: f.pro ?? linked.some(w => w.pro) }
})
const widgetCount = widgets.filter(w => w.id !== 'settings-menu').length
const moreWidgets = moreWidgetIds.map(widgetById).filter(isWidget)

// play preview videos only while they are on screen
const root = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null
onMounted(() => {
  observer = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      }
    },
    { threshold: 0.25 },
  )
  root.value?.querySelectorAll('video').forEach(v => observer!.observe(v))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section id="features" ref="root" class="section">
    <h2 class="section-title">Unique Features</h2>
    <!-- <p class="intro">Things you won't find in other RaceRoom HUDs.</p> -->

    <div class="feature-grid">
      <article
        v-for="c in cards"
        :key="c.id"
        class="feature-card"
        :class="{ linked: c.linked.length > 0 }"
        @click="c.linked[0] && emit('select', c.linked[0].id)"
      >
        <div v-if="c.mediaFiles.length" class="feature-media">
          <template v-for="m in c.mediaFiles" :key="m">
            <video v-if="isVideo(m)" :src="srcFor(m)" muted loop playsinline preload="metadata" />
            <img v-else :src="srcFor(m)" :alt="c.title" loading="lazy" />
          </template>
        </div>
        <div class="feature-body">
          <div class="feature-head">
            <h3>{{ c.title }}</h3>
            <span v-if="c.pro" class="tag-pro">Pro</span>
            <span v-if="c.isNew" class="tag-new">New</span>
          </div>
          <!-- text is our own static data, so HTML (e.g. <kbd class="kbd">) is allowed -->
          <p v-html="c.text" />
          <div v-if="c.linked.length" class="feature-links">
            <button
              v-for="w in c.linked"
              :key="w.id"
              type="button"
              class="feature-link"
              @click.stop="emit('select', w.id)"
            >{{ w.name }} →</button>
          </div>
        </div>
      </article>

      <article class="feature-card feature-card--more">
        <div class="feature-body">
          <h3>And plenty more</h3>
          <p>{{ widgetCount }} widgets in total, each one configurable per layout.</p>
          <div class="more-chips">
            <button
              v-for="w in moreWidgets"
              :key="w.id"
              type="button"
              class="widget-pill"
              :class="{ pro: w.pro }"
              @click="emit('select', w.id)"
            >{{ w.name }}</button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.intro { color: var(--text-muted); margin: -0.75rem 0 1.25rem; font-size: 0.92rem; }

.feature-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

.feature-card {
  display: flex; flex-direction: column;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color 0.15s, transform 0.15s;
}
.feature-card.linked { cursor: pointer; }
.feature-card.linked:hover { border-color: var(--accent); transform: translateY(-2px); }

.feature-media {
  height: 190px;
  background: #0d0d0d;
  border-bottom: 1px solid var(--border);
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 0.75rem;
  padding: 1rem;
}
.feature-media img,
.feature-media video {
  max-width: 100%; min-height: 0; max-height: 100%;
  object-fit: contain; display: block;
}

.feature-body { padding: 1rem 1.25rem 1.1rem; display: flex; flex-direction: column; gap: 0.4rem; flex: 1; }
.feature-head { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.feature-body h3 { font-size: 1rem; font-weight: 900; }
.feature-body p { color: var(--text-muted); font-size: 0.88rem; }

.feature-links { margin-top: auto; display: flex; flex-wrap: wrap; gap: 0 1.1rem; }
.feature-link {
  font-family: inherit; font-size: 0.8rem; font-weight: 600;
  color: var(--accent); background: none; border: none; padding: 0.3rem 0 0;
  cursor: pointer;
}
.feature-link:hover { text-decoration: underline; }

.tag-new {
  font-size: 0.7rem; font-weight: 700;
  color: var(--accent); background: var(--accent-dim);
  border: 1px solid var(--accent); border-radius: 4px; padding: 0.1rem 0.45rem;
}

.feature-card--more { border-style: dashed; }
.feature-card:not(:has(.feature-media)) .feature-body { justify-content: center; }
.more-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.5rem; }

@media (max-width: 680px) {
  .feature-grid { grid-template-columns: 1fr; }
}
</style>
