<script setup>
defineProps({ type: { type: String, required: true }, title: { type: String, required: true } })
</script>
<template>
  <div class="project-visual" :class="`project-visual--${type}`" role="img" :aria-label="title">
    <div class="visual-app-window">
      <div class="visual-app-bar"><div class="visual-app-dots"><i></i><i></i><i></i></div><span>FUTURISTIC LABS / {{ type.toUpperCase() }}</span><span class="visual-app-indicator">● SAMPLE DATA</span></div>
      <template v-if="type === 'planning'">
        <div class="planning-layout">
          <aside class="visual-sidebar"><b>WORKSPACE</b><span class="selected">Overview</span><span>Orders</span><span>Resources</span><span>Schedule</span><span>Reports</span></aside>
          <div class="visual-dashboard">
            <div class="visual-dashboard-heading"><div><small>PRODUCTION / OVERVIEW</small><strong>Planning workspace</strong></div><span class="visual-pill">SYNCED</span></div>
            <div class="visual-kpis"><div><small>OPEN ORDERS</small><b>128</b><em>+12 this week</em></div><div><small>TO SCHEDULE</small><b>36</b><em>Across 4 groups</em></div><div><small>RESOURCES</small><b>08</b><em>2 need attention</em></div></div>
            <div class="visual-table"><div><span>ORDER / ITEM</span><span>PRIORITY</span><span>STATUS</span></div><div><span>PR-2048 / Assembly</span><i>HIGH</i><b>READY</b></div><div><span>PR-2051 / Components</span><i>NORMAL</i><b>PLANNING</b></div><div><span>PR-2057 / Housing</span><i>HIGH</i><b>REVIEW</b></div><div><span>PR-2062 / Finishing</span><i>NORMAL</i><b>QUEUED</b></div></div>
          </div>
        </div>
      </template>
      <template v-else-if="type === 'research'">
        <div class="research-layout"><aside class="research-rail"><b>PH.</b><span class="active">⌕</span><span>◷</span><span>◎</span><span>⚙</span></aside>
          <div class="research-main"><div class="research-heading"><strong>Problem discovery</strong><span>NEW SEARCH +</span></div><div class="research-query">⌕ &nbsp; recurring workflow problems <b>SEARCH</b></div>
            <div class="research-stats"><div><small>FINDINGS</small><strong>246</strong></div><div><small>SOURCES</small><strong>18</strong></div><div><small>DUPLICATES</small><strong>32</strong></div></div>
            <div class="research-result"><span class="source-mark">SE</span><div><b>Repeated manual data entry between tools</b><small>Stack Exchange · Source tracked</small></div><em>RELEVANT</em></div>
            <div class="research-result"><span class="source-mark">GH</span><div><b>Teams maintaining duplicate status reports</b><small>Community discussion · Source tracked</small></div><em>REVIEW</em></div>
            <div class="research-result"><span class="source-mark">WB</span><div><b>Fragmented process documentation</b><small>Web source · Source tracked</small></div><em>NEW</em></div>
          </div>
        </div>
      </template>
      <template v-else>
        <div class="platform-layout"><div class="platform-sidebar"><b>FL.</b><span class="on"></span><span></span><span></span><span></span></div>
          <div class="platform-page"><div class="platform-nav"><b>FUTURISTIC LABS</b><span>ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span><i>PL / EN</i></div>
            <div class="platform-hero"><small>TECHNOLOGY / INNOVATION / PRODUCTS</small><strong>Ideas into<br><em>systems.</em></strong><p>Digital products and tools built around real problems.</p><div class="platform-button">EXPLORE THE WORK ↗</div></div>
            <div class="platform-cards"><span>01&nbsp; SOFTWARE</span><span>02&nbsp; AUTOMATION</span><span>03&nbsp; PRODUCTS</span></div>
          </div>
        </div>
      </template>
    </div>
    <span class="visual-watermark">ILLUSTRATIVE INTERFACE</span>
  </div>
</template>
