import { defineStore } from 'pinia'

const screenshots = import.meta.glob('../assets/portfolio/screenshots/*', { eager: true, query: '?url', import: 'default' })

export const useProjectsStore = defineStore('projects', {
  state: () => ({ projects: [
    {
      id: 'production-planning', featured: true, screenshot: null, visual: 'planning',
      status: { pl: 'W TRAKCIE ROZWOJU', en: 'IN DEVELOPMENT' },
      category: { pl: 'Systemy biznesowe / Produkcja', en: 'Business systems / Manufacturing' },
      title: { pl: 'System wspomagania planowania produkcji', en: 'Production Planning Support System' },
      description: {
        pl: 'Aplikacja wspierająca planistę w łączeniu danych z wielu źródeł, kontroli struktur produktów i przygotowywaniu zadań produkcyjnych. Projekt rozwijany na bazie rzeczywistych procesów, bez danych i szczegółów konkretnego zakładu.',
        en: 'An application that helps production planners combine data from multiple sources, validate product structures and prepare production tasks. Developed around real operational workflows, without exposing company-specific data or processes.'
      },
      problem: {
        pl: 'Dane potrzebne do planowania są rozproszone między eksportami systemów, arkuszami i ręcznymi aktualizacjami.',
        en: 'Planning data is scattered across system exports, spreadsheets and manual updates.'
      },
      solution: {
        pl: 'Jeden interfejs do importu, walidacji i porządkowania danych oraz przygotowania widoków wspierających planowanie.',
        en: 'A single interface for importing, validating and organizing data, then presenting planning-focused views.'
      },
      features: {
        pl: ['Import danych z plików', 'Walidacja i edycja struktur', 'Widoki kolejek i statusów', 'Frontend Vue 3 + API Django'],
        en: ['File-based data imports', 'Structure validation and editing', 'Queues and status views', 'Vue 3 frontend + Django API']
      },
      tags: ['Vue 3', 'Django', 'Python', 'Excel', 'Workflow'],
      previewLabel: { pl: '01 / PRODUCTION SYSTEMS', en: '01 / PRODUCTION SYSTEMS' }
    },
    {
      id: 'problem-hunter', featured: true, screenshot: null, visual: 'research',
      status: { pl: 'PROTOTYP', en: 'PROTOTYPE' },
      category: { pl: 'Produkt własny / Research', en: 'Independent product / Research' },
      title: { pl: 'Problem Hunter', en: 'Problem Hunter' },
      description: {
        pl: 'Narzędzie do systematycznego zbierania sygnałów o problemach użytkowników i oceny potencjału pomysłów produktowych. Pomaga gromadzić dowody, źródła i historię przeprowadzonych analiz.',
        en: 'A tool for systematically collecting signals about user problems and evaluating product opportunities. It helps gather evidence, source references and a traceable history of research.'
      },
      problem: {
        pl: 'Weryfikacja pomysłu często kończy się chaotycznymi notatkami, powtarzającymi się wynikami i trudnością w dotarciu do źródła obserwacji.',
        en: 'Idea validation often results in scattered notes, duplicate findings and weak traceability back to original sources.'
      },
      solution: {
        pl: 'Rejestrowanie wyszukiwań i źródeł, normalizacja wyników, deduplikacja oraz możliwość wymiany dostawców danych.',
        en: 'Search-run and source tracking, normalized findings, deduplication and a provider-based data collection architecture.'
      },
      features: {
        pl: ['Historia wyszukiwań', 'Pochodzenie i źródła danych', 'Deduplikacja wyników', 'Wymienni dostawcy danych'],
        en: ['Search history', 'Data provenance and sources', 'Finding deduplication', 'Pluggable data providers']
      },
      tags: ['Python', 'SQLite', 'Search Providers', 'Data Provenance'],
      previewLabel: { pl: '02 / PRODUCT RESEARCH', en: '02 / PRODUCT RESEARCH' }
    },
    {
      id: 'futuristic-platform', featured: true, screenshot: null, visual: 'platform',
      status: { pl: 'W TRAKCIE ROZWOJU', en: 'IN DEVELOPMENT' },
      category: { pl: 'Platforma własna / Web', en: 'Internal platform / Web' },
      title: { pl: 'Futuristic Labs Platform', en: 'Futuristic Labs Platform' },
      description: {
        pl: 'Wielojęzyczna platforma marki, rozwijana jako fundament pod portfolio, publikacje i zaplecze operacyjne. Obecny frontend działa w Vue 3; kolejnym etapem jest osobne API Django i panel zarządzania treścią.',
        en: 'A multilingual brand platform designed as a foundation for a portfolio, publishing and internal operations. The current frontend runs on Vue 3; a separate Django API and content management interface are planned next.'
      },
      problem: {
        pl: 'Strona marki i narzędzia do zarządzania treścią nie powinny być na stałe związane z ręczną edycją kodu.',
        en: 'A brand website and its content workflows should not depend permanently on editing application code by hand.'
      },
      solution: {
        pl: 'Oddzielenie statycznego frontendu od przyszłego backendu i stopniowe przenoszenie zarządzania treścią do API.',
        en: 'Separating the static frontend from the future backend and gradually moving content management into an API.'
      },
      features: {
        pl: ['Polski i angielski', 'Vue 3 + Vite', 'Modułowa architektura', 'Planowane API Django'],
        en: ['Polish and English', 'Vue 3 + Vite', 'Modular architecture', 'Django API planned']
      },
      tags: ['Vue 3', 'Vite', 'Vue I18n', 'Django (planned)'],
      previewLabel: { pl: '03 / DIGITAL PLATFORM', en: '03 / DIGITAL PLATFORM' }
    }
  ]}),
  getters: {
    allProjects: state => state.projects,
    featuredProjects: state => state.projects.filter(project => project.featured),
    getScreenshotUrl: () => filename => {
      if (!filename) return null
      const entry = Object.entries(screenshots).find(([path]) => path.split('/').pop() === filename)
      return entry?.[1] ?? null
    }
  }
})
