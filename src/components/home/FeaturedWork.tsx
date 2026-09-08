import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { getFeaturedProjects } from '../../data/projects'
import { isSupportedLocale } from '../../i18n/locales'
import type { Project } from '../../types/content'

function ProjectLinks({ project, locale }: { project: Project; locale: string }) {
  const { t } = useTranslation()

  return (
    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
      <Link
        className="focus-ring border-b border-action pb-1 transition-colors hover:border-action-hover"
        to={`/${locale}/projects/${project.slug}`}
      >
        {t('pages.home.actions.readCaseStudy')} →
      </Link>
      {project.links.map((link) => (
        <a
          className="focus-ring border-b border-line pb-1 text-muted transition-colors hover:border-action hover:text-ink"
          href={link.href}
          key={`${link.kind}-${link.href}`}
          rel="noreferrer"
          target="_blank"
        >
          {link.labelKey
            ? t(link.labelKey)
            : t(`content.links.${link.kind}`)}{' '}
          <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}

export function FeaturedWork() {
  const { t } = useTranslation()
  const { locale } = useParams()
  const activeLocale = isSupportedLocale(locale) ? locale : 'en'
  const projects = getFeaturedProjects()

  return (
    <section className="bg-surface py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[82rem] px-6 lg:px-10">
        <header className="grid min-w-0 gap-8 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.58fr)] lg:items-end lg:pb-20">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-action-readable">
              {t('pages.home.featured.label')}
            </p>
            <h2 className="mt-5 max-w-3xl text-[clamp(2.75rem,6vw,5.75rem)] font-semibold leading-[0.94] tracking-[-0.055em] text-balance">
              {t('pages.home.featured.title')}
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-8 text-muted">
            {t('pages.home.featured.description')}
          </p>
        </header>

        <div className="border-b border-line">
          {projects.map((project, index) => {
            const image = project.media[0]
            const letter = String.fromCharCode(65 + index)

            return (
              <article
                className="grid min-w-0 gap-8 border-t border-line py-10 sm:py-12 lg:grid-cols-[4.5rem_minmax(16rem,0.82fr)_minmax(22rem,1.18fr)] lg:items-center lg:gap-10 lg:py-14"
                key={project.id}
              >
                <p
                  aria-hidden="true"
                  className="font-mono text-4xl font-medium tracking-[-0.06em] text-action-readable lg:self-start"
                >
                  {letter}
                </p>

                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-green-readable">
                    {t(`content.projectCategories.${project.category}`)} ·{' '}
                    {t(`content.projectStatuses.${project.status}`)}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                    {t(`${project.translationKey}.title`)}
                  </h3>
                  <p className="mt-5 max-w-xl text-base leading-7 text-muted">
                    {t(`${project.translationKey}.summary`)}
                  </p>
                  <p className="mt-6 max-w-xl text-xs leading-6 text-muted">
                    {project.technologies.join(' · ')}
                  </p>
                  <ProjectLinks project={project} locale={activeLocale} />
                </div>

                {image ? (
                  <figure className="min-w-0 lg:justify-self-end">
                    <div className="overflow-hidden border border-line bg-page p-3 sm:p-4">
                      <img
                        alt={t(image.altKey)}
                        className="h-auto w-full"
                        decoding="async"
                        height={image.height}
                        loading={index === 0 ? 'eager' : image.loading}
                        src={image.src}
                        width={image.width}
                      />
                    </div>
                    {image.captionKey ? (
                      <figcaption className="mt-3 max-w-xl text-xs leading-5 text-muted">
                        {t(image.captionKey)}
                      </figcaption>
                    ) : null}
                  </figure>
                ) : null}
              </article>
            )
          })}
        </div>

        <div className="mt-10 flex justify-end">
          <Link
            className="focus-ring border-b border-ink pb-1 text-sm font-semibold"
            to={`/${activeLocale}/projects`}
          >
            {t('pages.home.actions.viewAllProjects')} →
          </Link>
        </div>
      </div>
    </section>
  )
}
