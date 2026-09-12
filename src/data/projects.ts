import type { Project } from '../types/content'

export const projects: readonly Project[] = [
  {
    id: 'job-application-tracker',
    slug: 'job-application-tracker',
    translationKey: 'content.projects.jobApplicationTracker',
    category: 'product',
    status: 'maintained',
    featured: true,
    order: 1,
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Vercel',
    ],
    links: [
      {
        kind: 'live',
        href: 'https://jobs.ivocamacho.com',
      },
      {
        kind: 'github',
        href: 'https://github.com/NotAnnieMore/job-application-tracker',
      },
    ],
    media: [
      {
        src: '/images/projects/job-application-tracker/dashboard.webp',
        altKey: 'content.projects.jobApplicationTracker.imageAlt',
        captionKey: 'content.projects.jobApplicationTracker.imageCaption',
        width: 1787,
        height: 880,
        loading: 'eager',
      },
      {
        src: '/images/projects/job-application-tracker/applications.webp',
        altKey: 'content.projects.jobApplicationTracker.applicationsImageAlt',
        captionKey:
          'content.projects.jobApplicationTracker.applicationsImageCaption',
        width: 1787,
        height: 880,
        loading: 'lazy',
      },
      {
        src: '/images/projects/job-application-tracker/interview.webp',
        altKey: 'content.projects.jobApplicationTracker.interviewImageAlt',
        captionKey:
          'content.projects.jobApplicationTracker.interviewImageCaption',
        width: 1787,
        height: 880,
        loading: 'lazy',
      },
      {
        src: '/images/projects/job-application-tracker/interview-mobile.webp',
        altKey: 'content.projects.jobApplicationTracker.mobileImageAlt',
        captionKey:
          'content.projects.jobApplicationTracker.mobileImageCaption',
        width: 640,
        height: 1453,
        loading: 'lazy',
      },
    ],
  },
  {
    id: 'als-thesis',
    slug: 'als-prognosis-thesis',
    translationKey: 'content.projects.alsThesis',
    category: 'academic',
    status: 'completed',
    featured: true,
    order: 2,
    technologies: [
      'Python',
      'Jupyter Notebook',
      'Machine Learning',
      'Explainable AI',
    ],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/NotAnnieMore/ALSThesis',
        labelKey: 'content.links.mainRepository',
      },
      {
        kind: 'github',
        href: 'https://github.com/NotAnnieMore/ThesisReplication',
        labelKey: 'content.links.replicationRepository',
      },
    ],
    media: [
      {
        src: '/images/projects/als-thesis/experimental-pipeline.webp',
        altKey: 'content.projects.alsThesis.imageAlt',
        captionKey: 'content.projects.alsThesis.imageCaption',
        width: 1800,
        height: 900,
        loading: 'lazy',
      },
      {
        src: '/images/projects/als-thesis/study-2-ranking-sensitivity.webp',
        altKey: 'content.projects.alsThesis.rankingSensitivityImageAlt',
        captionKey: 'content.projects.alsThesis.rankingSensitivityImageCaption',
        width: 1963,
        height: 878,
        loading: 'lazy',
      },
      {
        src: '/images/projects/als-thesis/study-1-feature-importance.webp',
        altKey: 'content.projects.alsThesis.studyOneImportanceImageAlt',
        captionKey: 'content.projects.alsThesis.studyOneImportanceImageCaption',
        width: 1800,
        height: 1335,
        loading: 'lazy',
      },
      {
        src: '/images/projects/als-thesis/study-2-feature-distributions.webp',
        altKey: 'content.projects.alsThesis.studyTwoDistributionsImageAlt',
        captionKey: 'content.projects.alsThesis.studyTwoDistributionsImageCaption',
        width: 2000,
        height: 935,
        loading: 'lazy',
      },
    ],
  },
  {
    id: 'cookbook',
    slug: 'cookbook',
    translationKey: 'content.projects.cookbook',
    category: 'product',
    status: 'maintained',
    featured: true,
    order: 3,
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Google Gemini',
      'PWA',
    ],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/NotAnnieMore/cookbook',
      },
    ],
    media: [
      {
        src: '/images/projects/cookbook/recipe-desktop.webp',
        altKey: 'content.projects.cookbook.recipeImageAlt',
        captionKey: 'content.projects.cookbook.recipeImageCaption',
        width: 1141,
        height: 583,
        loading: 'eager',
      },
      {
        src: '/images/projects/cookbook/add-recipe.webp',
        altKey: 'content.projects.cookbook.addRecipeImageAlt',
        captionKey: 'content.projects.cookbook.addRecipeImageCaption',
        width: 478,
        height: 442,
        loading: 'lazy',
      },
      {
        src: '/images/projects/cookbook/import-preview.webp',
        altKey: 'content.projects.cookbook.importPreviewImageAlt',
        captionKey: 'content.projects.cookbook.importPreviewImageCaption',
        width: 975,
        height: 903,
        loading: 'lazy',
      },
      {
        src: '/images/projects/cookbook/home-mobile.webp',
        altKey: 'content.projects.cookbook.homeMobileImageAlt',
        captionKey: 'content.projects.cookbook.homeMobileImageCaption',
        width: 452,
        height: 737,
        loading: 'lazy',
      },
      {
        src: '/images/projects/cookbook/cook-mode.webp',
        altKey: 'content.projects.cookbook.cookModeImageAlt',
        captionKey: 'content.projects.cookbook.cookModeImageCaption',
        width: 480,
        height: 960,
        loading: 'lazy',
      },
      {
        src: '/images/projects/cookbook/chef-piteu-brand-board.webp',
        altKey: 'content.projects.cookbook.brandImageAlt',
        captionKey: 'content.projects.cookbook.brandImageCaption',
        width: 1024,
        height: 1536,
        loading: 'lazy',
      },
    ],
  },
  {
    id: 'professional-portfolio',
    slug: 'professional-portfolio',
    translationKey: 'content.projects.professionalPortfolio',
    category: 'product',
    status: 'in-progress',
    featured: false,
    order: 4,
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'i18next',
    ],
    links: [
      {
        kind: 'github',
        href: 'https://github.com/NotAnnieMore/portfolio',
      },
    ],
    media: [
      {
        src: '/images/projects/portfolio/home-desktop.webp',
        altKey: 'content.projects.professionalPortfolio.desktopImageAlt',
        captionKey:
          'content.projects.professionalPortfolio.desktopImageCaption',
        width: 1800,
        height: 1375,
        loading: 'eager',
      },
      {
        src: '/images/projects/portfolio/projects-mobile.webp',
        altKey: 'content.projects.professionalPortfolio.mobileImageAlt',
        captionKey: 'content.projects.professionalPortfolio.mobileImageCaption',
        width: 395,
        height: 855,
        loading: 'lazy',
      },
    ],
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug)
}

export function getFeaturedProjects() {
  return [...projects]
    .filter((project) => project.featured)
    .sort((first, second) => first.order - second.order)
}

export function getOrderedProjects() {
  return [...projects].sort((first, second) => first.order - second.order)
}
