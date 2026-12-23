<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import AppBackground from './components/AppBackground.vue'
import { widgets, widgetCategories } from './data/widgets'
import { changelog } from './data/changelog'
import PreviewGallery from './components/PreviewGallery.vue'
import VideoGallery from './components/VideoGallery.vue'
import WhyRro from './components/WhyRro.vue'
import FeatureShowcase from './components/FeatureShowcase.vue'
import SupportersSection from './components/SupportersSection.vue'
import { supporters } from './data/supporters'
import KeyCombo from './components/KeyCombo.vue'
import { hotkeyGroups } from './data/hotkeys'

// Widget linkage and defaulting
const widgetSection = ref<HTMLElement | null>(null)
const activeWidgetId = ref('standings')

function selectWidget(id: string, scroll = false) {
  activeWidgetId.value = id
  const url = new URL(window.location.href)
  url.searchParams.set('widget', id)
  history.replaceState(null, '', url)
  if (scroll) {
    widgetSection.value?.scrollIntoView({ behavior: 'smooth' })
  }
}

function blockImageContextMenu(e: MouseEvent) {
  if (e.target instanceof HTMLImageElement) {
    e.preventDefault()
  }
}

onMounted(() => {
  const param = new URLSearchParams(window.location.search).get('widget')
  if (param && widgets.some(w => w.id === param)) {
    activeWidgetId.value = param
    setTimeout(() => widgetSection.value?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  document.addEventListener('contextmenu', blockImageContextMenu)
})
onUnmounted(() => {
  document.removeEventListener('contextmenu', blockImageContextMenu)
})

// Hamburger menu for mobile
const menuOpen = ref(false)

const baseUrl = import.meta.env.BASE_URL

// Set newest changelog entry as default
const activeVersionId = ref(changelog[0]!.version)

const activeEntry = computed(() => changelog.find(e => e.version === activeVersionId.value)!)

const activeWidget = computed(() => widgets.find(w => w.id === activeWidgetId.value)!)
const widgetGroups = widgetCategories.map(c => ({
  ...c,
  items: widgets.filter(w => w.category === c.id).sort((a, b) => a.name.localeCompare(b.name)),
}))
const settingsWidget = computed(() => widgets.find(w => w.id === 'settings-menu')!)
</script>

<template>
  <AppBackground />
  <nav>
    <span class="nav-brand" style="letter-spacing: 0.001rem;">Racing Overlay</span>
    <button class="nav-burger" @click="menuOpen = !menuOpen" :class="{ open: menuOpen }" aria-label="Menu">
      <span /><span /><span />
    </button>
    <div class="nav-links" :class="{ open: menuOpen }" @click="menuOpen = false">
      <a href="#why">Why RRO</a>
      <a href="#features">Features</a>
      <a href="#usage">Usage</a>
      <a href="#linux">Linux</a>
      <a href="#settings">Settings</a>
      <a href="#widgets">Widgets</a>
      <a href="#gallery">Gallery</a>
      <a href="#changelog">Changelog</a>
      <a href="#hotkeys">Hotkeys</a>
      <a href="#abbreviations">Abbreviations</a>
      <a v-if="supporters.length" href="#thanks">Thanks</a>
    </div>
    <div class="nav-download">
      <a href="https://www.overtake.gg/downloads/racing-overlay.83941/" target="_blank" rel="noopener noreferrer" class="btn-download">Download</a>
    </div>
  </nav>

  <div class="page">
    <!-- Hero -->
    <section class="hero">
      <!-- <h1 style="letter-spacing: 0.001rem;">Racing Overlay</h1> -->
      <p class="tagline">Raceroom companion hud, adding in-depth data and live analysis</p>
      <p class="tagline">ultimate performance, highly customisable</p>
    </section>

    <!-- Preview Videos -->
    <VideoGallery />

    <!-- Why RRO: rendering, VR, compatibility -->
    <WhyRro />

    <!-- Unique features -->
    <FeatureShowcase @select="id => selectWidget(id, true)" />

    <!-- Usage -->
    <section id="usage" class="section">
      <h2 class="section-title">Getting Started</h2>
      <p>- launch RRO with one of its desktop shortcuts, dxvk preferred</p>
      <p>- start a race session, go to track</p>
      <p>
        - press <KeyCombo :keys="['Ctrl', 'Shift', 'S']" /> to open the settings menu
      </p>
      <p>- to move widgets, click the "edit mode" checkbox, move widgets with left-click, change size with right-click</p>
      <p>
        - to close settings menu, press <KeyCombo :keys="['Ctrl', 'Shift', 'S']" /> again
      </p>
    </section>

    <!-- Linux -->
    <section id="linux" class="section">
      <h2 class="section-title">Linux</h2>
        <p>- start RaceRoom once with Proton (DXVK mode, the default), then close it</p>
        <p>- run the installer inside the game's prefix: <code>protontricks-launch --appid 211500 RRO_&lt;version&gt;_setup.exe</code></p>
        <p>- leave the Linux option ticked; if setup can't find the game, pick the folder with RRRE64.exe (steamapps/common/raceroom racing experience/Game/x64, Linux paths are under drive Z:)</p>
        <p>- start RaceRoom from Steam as usual, the overlay loads with the game (desktop shortcuts are Windows-only)</p>
        <p>- prefer launch options? untick the Linux option and use <code>WINEDLLOVERRIDES="winevulkan=n,b" %command%</code></p>
        <p>- turn the overlay off for one session: <code>WINEDLLOVERRIDES="winevulkan=b" %command%</code></p>
        <p>- VR is currently not supported under Linux</p>
    </section>

    <!-- Settings -->
    <section id="settings" class="section">
      <h2 class="section-title">Settings menu</h2>

        <p style="margin-bottom:1rem; color: var(--text-muted); font-size:0.88rem;">
          Press <KeyCombo :keys="['Ctrl', 'Shift', 'S']" /> to open the settings menu
        </p>

        <!-- Single card for settings menu -->
        <div class="widget-display">
          <div class="widget-card">
            <div class="widget-header">
              <h3>{{ settingsWidget.name }}</h3>
              <span v-if="settingsWidget.pro" class="tag-pro">Pro</span>
            </div>
            <ul v-if="settingsWidget.bullets && settingsWidget.bullets.length">
              <li v-for="(b, i) in settingsWidget.bullets" :key="i" v-html="b" />
            </ul>
            <p v-else style="color: var(--text-muted); font-size: 0.88rem;">No additional information.</p>
          </div>
          <div :class="['widget-preview-pane', { 'widget-preview-pane--tall': settingsWidget.tallPreview }]">
            <video
              :class="['widget-preview-img', { 'widget-preview-tall-img': settingsWidget.tallPreview }]"
              v-if="settingsWidget.video"
              :src="baseUrl + settingsWidget.video.replace(/^\//, '')"
              class="widget-preview-img"
              autoplay loop muted playsinline
            />
            <img
              :class="['widget-preview-img', { 'widget-preview-tall-img': settingsWidget.tallPreview }]"
              v-else-if="settingsWidget.preview"
              :src="baseUrl + settingsWidget.preview.replace(/^\//, '')"
              :alt="settingsWidget.name + ' preview'"
              class="widget-preview-img"
            />
            <div v-else class="widget-preview-empty">no preview available</div>
          </div>
        </div>
    </section>

    <!-- Widgets -->
    <section id="widgets" class="section" ref="widgetSection">
      <h2 class="section-title">Widgets</h2>

      <!-- Pill index, grouped like the settings menu tabs -->
      <div class="widget-index-groups">
        <div v-for="g in widgetGroups" :key="g.id" class="widget-index-group">
          <span class="widget-index-label">{{ g.label }} <span class="widget-index-count">{{ g.items.length }}</span></span>
          <div class="widget-index">
            <button
              v-for="w in g.items"
              :key="w.id"
              type="button"
              class="widget-pill"
              :class="{ active: activeWidgetId === w.id, pro: w.pro }"
              @click="selectWidget(w.id)"
            >{{ w.name }}</button>
          </div>
        </div>
      </div>

      <!-- Single active card -->
      <div class="widget-display">
        <div class="widget-card">
          <div class="widget-header">
            <h3>{{ activeWidget.name }}</h3>
            <span v-if="activeWidget.pro" class="tag-pro">Pro</span>
          </div>
          <ul v-if="activeWidget.bullets && activeWidget.bullets.length">
            <li v-for="(b, i) in activeWidget.bullets" :key="i" v-html="b" />
          </ul>
          <p v-else style="color: var(--text-muted); font-size: 0.88rem;">No additional information.</p>
        </div>
        <div :class="['widget-preview-pane', { 'widget-preview-pane--tall': activeWidget.tallPreview }]">
          <video
            :class="['widget-preview-img', { 'widget-preview-tall-img': activeWidget.tallPreview }]"
            v-if="activeWidget.video"
            :src="baseUrl + activeWidget.video.replace(/^\//, '')"
            class="widget-preview-img"
            autoplay loop muted playsinline
          />
          <img
            :class="['widget-preview-img', { 'widget-preview-tall-img': activeWidget.tallPreview }]"
            v-else-if="activeWidget.preview"
            :src="baseUrl + activeWidget.preview.replace(/^\//, '')"
            :alt="activeWidget.name + ' preview'"
            class="widget-preview-img"
          />
          <div v-else class="widget-preview-empty">no preview available</div>
        </div>
      </div>
    </section>

    <!-- Preview Gallery -->
    <section id="gallery" class="section">
      <h2 class="section-title">Gallery</h2>
      <PreviewGallery />
    </section>

    <!-- Changelog -->
    <section id="changelog" class="section">
      <h2 class="section-title">Changelog</h2>

      <div class="widget-index">
        <button
        v-for="entry in changelog"
        :key="entry.version"
        class="widget-pill"
        :class="{ active: activeVersionId === entry.version, pro: entry.pro }"
        @click="activeVersionId = entry.version"
        >{{ entry.label }}</button>
      </div>

      <div class="widget-card" style="max-width: 640px;">
        <div class="widget-header">
          <h3>Version {{ activeEntry.version }}</h3>
          <span v-if="activeEntry.pro" class="tag-pro">Pro</span>
        </div>
        <template v-for="(section, i) in activeEntry.sections" :key="i">
          <p v-if="section.heading" style="font-weight:600; margin: 0.75rem 0 0.25rem;">
            {{ section.heading }}
          </p>
          <ul>
            <li v-for="(item, j) in section.items" :key="j" v-html="item" />
          </ul>
        </template>
      </div>
    </section>

    <!-- Hotkeys -->
    <section id="hotkeys" class="section">
      <h2 class="section-title">Hotkeys</h2>
      <div class="hotkey-groups">
        <div v-for="col in [1, 2]" :key="col" class="hotkey-column">
          <div v-for="g in hotkeyGroups.filter(g => g.column === col)" :key="g.title" class="hotkey-group">
            <h3>{{ g.title }} <span v-if="g.note" class="hotkey-note">{{ g.note }}</span></h3>
            <div class="hotkey-list">
              <div v-for="(h, i) in g.items" :key="i" class="hotkey-row">
                <KeyCombo :keys="h.keys" />
                <span>{{ h.action }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Abbreviations -->
    <section id="abbreviations" class="section">
      <h2 class="section-title">Abbreviations</h2>
      <table class="abbrev-table">
        <tbody>
          <tr><td>°C</td><td>Degree celsius</td></tr>
          <tr><td>°F</td><td>Degree Fahrenheit</td></tr>
          <tr><td>ABS</td><td>Anti-lock Braking System</td></tr>
          <tr><td>BB</td><td>Brake Balance</td></tr>
          <tr><td>DRS</td><td>Drag Reduction System</td></tr>
          <tr><td>EB</td><td>Engine Brake</td></tr>
          <tr><td>EM</td><td>Engine Map</td></tr>
          <tr><td>FPS</td><td>Frames Per Second</td></tr>
          <tr><td>HY</td><td>Hypercars</td></tr>
          <tr><td>kPa</td><td>Kilopascal</td></tr>
          <tr><td>psi</td><td>Pound-Force per Square Inch</td></tr>
          <tr><td>PTP</td><td>Push to Pass</td></tr>
          <tr><td>RPM</td><td>Revolutions per Minute</td></tr>
          <tr><td>SoF</td><td>Strength of Field</td></tr>
          <tr><td>TC</td><td>Traction Control</td></tr>
          <tr><td>VE</td><td>Virtual Energy</td></tr>
        </tbody>
      </table>
    </section>

    <!-- Special thanks (hidden while src/data/supporters.ts is empty) -->
    <SupportersSection />
  </div>

  <footer>
    <p>© 2026 Racing Overlay</p>
  </footer>
</template>
