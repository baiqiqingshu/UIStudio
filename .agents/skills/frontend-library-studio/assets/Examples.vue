<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import FlowchartExample from './FlowchartExample.vue'
import FishboneExample from './FishboneExample.vue'

const showFishbone = ref(false)
function syncHash() {
  showFishbone.value = window.location.hash === '#fishbone'
}
syncHash()
onMounted(() => window.addEventListener('hashchange', syncHash))
onUnmounted(() => window.removeEventListener('hashchange', syncHash))
</script>

<template>
  <header>
    <nav aria-label="图表示例">
      <strong>Frontend Library Studio</strong>
      <a href="#flowchart" :aria-current="showFishbone ? undefined : 'page'">流程图</a>
      <a href="#fishbone" :aria-current="showFishbone ? 'page' : undefined">鱼骨图</a>
    </nav>
  </header>
  <main>
    <KeepAlive>
      <component :is="showFishbone ? FishboneExample : FlowchartExample" />
    </KeepAlive>
  </main>
</template>

<style scoped>
header {
  background: #fff;
  border-bottom: 1px solid #d9e2ee;
}
nav {
  display: flex;
  align-items: center;
  gap: 4px;
  max-width: 1600px;
  margin-inline: auto;
  padding: 8px clamp(12px, 2vw, 32px);
  font: 14px/1.5 'Microsoft YaHei', 'PingFang SC', sans-serif;
}
strong {
  margin-right: 20px;
  color: #1c2e46;
  font-size: 16px;
}
a {
  padding: 8px 16px;
  border-radius: 6px;
  color: #52647c;
  font-weight: 600;
  text-decoration: none;
}
a[aria-current] {
  background: #edf4ff;
  color: #1d5bd6;
}
a:hover {
  color: #1d5bd6;
  text-decoration: underline;
  text-underline-offset: 4px;
}
a:focus-visible {
  outline: 2px solid #1d5bd6;
  outline-offset: 2px;
}
@media (max-width: 440px) {
  strong {
    display: none;
  }
  a {
    flex: 1;
    padding-block: 12px;
    text-align: center;
  }
}
</style>
