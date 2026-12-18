<script setup lang="ts">
import { ref, computed } from 'vue'
import { perfShots, compatibility } from '../data/features'

const baseUrl = import.meta.env.BASE_URL
const srcFor = (file: string) => baseUrl + file.replace(/^\//, '')

const baseline = Math.max(...perfShots.map(s => s.fps))
const activeId = ref(perfShots[perfShots.length - 1]?.id ?? '')
const activeShot = computed(() => perfShots.find(s => s.id === activeId.value))

function costLabel(fps: number) {
  if (fps >= baseline) return 'baseline'
  return `−${Math.round((1 - fps / baseline) * 100)}%`
}
</script>

<template>
  <section id="why" class="section">
    <h2 class="section-title">Why RRO</h2>

    <!-- Pillar 1: native rendering, with proof -->
    <div class="pillar pillar--wide">
      <div class="pillar-text">
        <h3>Inside the frame, not on top of it</h3>
        <p>
          Other RaceRoom overlays either float in a separate transparent window above the game,
          or run as a WebHUD: web pages rendered by an embedded browser (CEF) with all the bloat and performance drain a
          browser brings along.
        </p>
        <p>RRO draws its widgets directly into the game's own frame.</p>
        <ul class="pillar-points">
          <li>no browser engine, no extra window, no compositor in between</li>
          <li>updates every frame, in sync with the game</li>
          <li>works in fullscreen and appears in screenshots and recordings</li>
          <li>lighter than the in-game HUD itself</li>
        </ul>
      </div>

      <div class="perf">
        <div class="perf-bars" role="tablist" aria-label="Performance comparison">
          <button
            v-for="s in perfShots"
            :key="s.id"
            type="button"
            role="tab"
            class="perf-bar"
            :class="{ active: s.id === activeId, ours: s.id === 'rro' }"
            :aria-selected="s.id === activeId"
            @click="activeId = s.id"
          >
            <span class="perf-label">{{ s.label }}</span>
            <span class="perf-track"><span class="perf-fill" :style="{ width: (s.fps / baseline) * 100 + '%' }" /></span>
            <span class="perf-fps">{{ s.fps }} fps</span>
            <span class="perf-cost">{{ costLabel(s.fps) }}</span>
          </button>
        </div>
        <div class="perf-shot">
          <Transition name="crossfade">
            <img
              v-if="activeShot"
              :key="activeShot.id"
              :src="srcFor(activeShot.file)"
              :alt="`${activeShot.label}: ${activeShot.fps} fps`"
            />
          </Transition>
        </div>
        <p class="perf-caption">same spot, same scene, GPU-bound; fps from an external counter (top left)</p>
      </div>
    </div>

    <div class="pillar-row">
      <!-- Pillar 2: VR -->
      <div class="pillar">
        <h3>Proper VR</h3>
        <p>
          Not a mirrored desktop: in VR the overlay becomes its own panel, anchored in the cockpit
          and independent of the in-game HUD.
        </p>
        <ul class="pillar-points">
          <li>native OpenXR layer, re-centre any time with <kbd class="kbd">Ctrl+Shift+P</kbd></li>
          <li>the same widgets you use on the monitor</li>
          <li>DXVK mode, Windows</li>
        </ul>
      </div>

      <!-- Pillar 3: compatibility -->
      <div class="pillar">
        <h3>Fits your setup</h3>
        <p>One overlay for every screen configuration, configured the way you like it.</p>
        <div class="chips">
          <span v-for="c in compatibility" :key="c" class="chip">{{ c }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pillar {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
}
.pillar h3 { font-size: 1.05rem; font-weight: 900; margin-bottom: 0.5rem; }
.pillar p { color: var(--text-muted); font-size: 0.9rem; }
.pillar-points {
  margin-top: 0.75rem; padding-left: 1.1rem;
  color: var(--text-muted); font-size: 0.88rem;
}
.pillar-points li { margin-bottom: 0.2rem; }
.pillar-points li::marker { color: var(--text-muted); }

.pillar--wide {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: 1.5rem;
  margin-bottom: 1rem;
}
.pillar-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

/* performance comparison */
.perf-bars { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 0.6rem; }
.perf-bar {
  display: grid;
  grid-template-columns: 7.5rem 1fr 4rem 4.2rem;
  align-items: center; gap: 0.6rem;
  font-family: inherit; font-size: 0.8rem; text-align: left;
  color: var(--text-muted);
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 0.3rem 0.6rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}
.perf-bar:hover { border-color: #555; color: var(--text); }
.perf-bar.active { border-color: #777; background: var(--bg-card); color: var(--text); }
.perf-track { height: 6px; background: #111; border-radius: 3px; overflow: hidden; }
.perf-fill { display: block; height: 100%; background: #666; border-radius: 3px; }
.perf-bar.ours .perf-fill { background: var(--accent); }
.perf-fps { font-weight: 700; text-align: right; font-variant-numeric: tabular-nums; }
.perf-cost { text-align: right; font-variant-numeric: tabular-nums; }
.perf-bar.ours .perf-cost { color: var(--accent); font-weight: 700; }

.perf-shot {
  position: relative;
  aspect-ratio: 16 / 9;
  background: #000;
  border-radius: var(--radius);
  overflow: hidden;
}
.perf-shot img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.perf-caption { margin-top: 0.4rem; font-size: 0.72rem; color: var(--text-muted); }

.crossfade-enter-active, .crossfade-leave-active { transition: opacity 0.35s ease; }
.crossfade-enter-from, .crossfade-leave-to { opacity: 0; }

.chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.75rem; }
.chip {
  font-size: 0.78rem; color: var(--text-muted);
  background: var(--bg-raised); border: 1px solid var(--border);
  border-radius: 4px; padding: 0.15rem 0.55rem;
}

@media (max-width: 760px) {
  .pillar--wide, .pillar-row { grid-template-columns: 1fr; }
}
@media (max-width: 420px) {
  .perf-bar { grid-template-columns: 1fr 3.6rem 3.4rem; }
  .perf-track { display: none; }
}
</style>
