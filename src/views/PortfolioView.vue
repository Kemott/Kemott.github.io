<script setup>
import { useI18n } from 'vue-i18n'
import { useProjectsStore } from '../stores/projects'
import ProjectScreenshot from '../components/ProjectScreenshot.vue'
import ProjectVisual from '../components/ProjectVisual.vue'
const { locale } = useI18n()
const projectsStore = useProjectsStore()
function localized(value) { return value[locale.value] ?? value[locale.value.split('-')[0]] ?? value.en }
</script>
<template>
  <main class="portfolio-page section-padding"><div class="container">
    <div class="section-heading"><span class="section-number">PORTFOLIO / SELECTED PROJECTS</span><span class="section-tag">BUILT / IN DEVELOPMENT / PROTOTYPES</span></div>
    <div class="projects-list">
      <article v-for="(project, index) in projectsStore.allProjects" :key="project.id" class="project-item" :class="{ 'project-reverse': index % 2 === 1 }">
        <div class="project-preview"><ProjectScreenshot v-if="project.screenshot" :src="projectsStore.getScreenshotUrl(project.screenshot)" :alt="localized(project.title)" /><ProjectVisual v-else :type="project.visual" :title="localized(project.title)" /><span class="preview-label">{{ localized(project.previewLabel) }}</span></div>
        <div class="project-info"><span class="project-category">{{ localized(project.category) }}</span><h3>{{ localized(project.title) }}</h3><span class="project-status">{{ localized(project.status) }}</span><p>{{ localized(project.description) }}</p>
          <div class="project-detail-grid"><div><small>{{ locale === 'pl' ? 'PROBLEM' : 'THE PROBLEM' }}</small><p>{{ localized(project.problem) }}</p></div><div><small>{{ locale === 'pl' ? 'PODEJŚCIE' : 'THE APPROACH' }}</small><p>{{ localized(project.solution) }}</p></div></div>
          <ul class="project-features"><li v-for="feature in (project.features[locale] ?? project.features.en)" :key="feature">{{ feature }}</li></ul>
          <div class="project-tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
        </div>
      </article>
    </div>
  </div></main>
</template>
