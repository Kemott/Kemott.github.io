import { defineStore } from 'pinia'

const screenshots = import.meta.glob('../assets/portfolio/screenshots/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const useProjectsStore = defineStore('projects', {
  state: () => ({
    projects: [
      {
        id: 'analytics-tools',
        featured: true,
        screenshot: null,
        category: {
          pl: 'Dane i analityka',
          en: 'Data & analytics',
        },
        title: {
          pl: 'Narzędzia analityczne',
          en: 'Analytics tools',
        },
        description: {
          pl: 'Eksperymenty z przetwarzaniem danych, automatyzacją analiz i tworzeniem narzędzi wspierających podejmowanie decyzji.',
          en: 'Experiments in data processing, automated analysis and the development of decision-support tools.',
        },
        tags: ['Python', 'Data Processing', 'Automation'],
        previewLabel: {
          pl: '01 / DATA & ANALYTICS',
          en: '01 / DATA & ANALYTICS',
        },
      },
    ],
  }),
  getters: {
    allProjects: (state) => state.projects,
    featuredProjects: (state) => state.projects.filter((project) => project.featured),
    getScreenshotUrl: () => (filename) => {
      if (!filename) return null

      const entry = Object.entries(screenshots).find(([path]) =>
        path.split('/').pop() === filename
      )

      return entry?.[1] ?? null
    },
  },
})
