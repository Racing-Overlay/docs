<script setup lang="ts">
import { supporters, platformOf } from '../data/supporters'
</script>

<template>
  <section v-if="supporters.length" id="thanks" class="section thanks">
    <h2 class="section-title">Special Thanks..</h2>
    <p class="thanks-intro">..to everyone who supports Racing Overlay and keeps it going.</p>

    <ul class="thanks-list">
      <li v-for="s in supporters" :key="s.name">
        <a
          v-if="s.link"
          :href="s.link"
          target="_blank"
          rel="noopener noreferrer"
          class="supporter supporter--linked"
        >
          <span class="supporter-name">{{ s.name }}</span>
          <span v-if="platformOf(s.link)" class="supporter-platform">{{ platformOf(s.link) }} ↗</span>
        </a>
        <span v-else class="supporter">
          <span class="supporter-name">{{ s.name }}</span>
        </span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.thanks-intro { color: var(--text-muted); margin: -0.75rem 0 1.25rem; font-size: 0.92rem; }

.thanks-list {
  list-style: none; padding: 0; margin: 0;
  display: flex; flex-wrap: wrap; gap: 0.6rem;
}

.supporter {
  display: inline-flex; align-items: center; gap: 0.6rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 0.5rem 0.9rem;
  color: var(--text);
}
.supporter-name { font-weight: 700; font-size: 0.95rem; }
.supporter-platform {
  font-size: 0.75rem; color: var(--text-muted);
  border-left: 1px solid var(--border); padding-left: 0.6rem;
}

.supporter--linked { transition: border-color 0.15s, transform 0.15s; }
.supporter--linked:hover { border-color: var(--accent); transform: translateY(-1px); text-decoration: none; }
.supporter--linked:hover .supporter-platform { color: var(--accent); }
</style>
