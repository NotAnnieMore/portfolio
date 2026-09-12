import { BookOpen, Database, Image as ImageIcon, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { isSupportedLocale } from '../../i18n/locales'
import type { Project, ProjectMedia } from '../../types/content'
import { ProjectHighlights } from './ProjectHighlights'

const routineKeys = ['collection', 'recipe', 'cooking'] as const
const architectureNodes = [
  { key: 'interface', Icon: BookOpen },
  { key: 'data', Icon: Database },
  { key: 'media', Icon: ImageIcon },
  { key: 'assist', Icon: Sparkles },
] as const
const highlightKeys = ['people', 'entryPaths', 'sync'] as const

interface CookbookCaseStudyProps {
  project: Project
}

function ProjectFigure({
  image,
  className = '',
}: {
  image?: ProjectMedia
  className?: string
}) {
  const { t } = useTranslation()

  if (!image) return null

  return (
    <figure className={className}>
      <div className="overflow-hidden border border-line bg-page">
        <img
          alt={t(image.altKey)}
          className="h-auto w-full"
          decoding="async"
          height={image.height}
          loading={image.loading}
          src={image.src}
          width={image.width}
        />
      </div>
      {image.captionKey ? (
        <figcaption className="mt-3 text-xs leading-5 text-muted">
          {t(image.captionKey)}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function CookbookCaseStudy({ project }: CookbookCaseStudyProps) {
  const { t } = useTranslation()
  const { locale } = useParams()
  const activeLocale = isSupportedLocale(locale) ? locale : 'en'
  const [recipe, addRecipe, importPreview, homeMobile, cookMode, brand] =
    project.media
  const repository = project.links.find((link) => link.kind === 'github')

  return (
    <article>
      <header className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pb-28 sm:pt-28 lg:px-10 lg:pb-36 lg:pt-36">
        <Link
          className="focus-ring text-sm text-muted transition-colors hover:text-ink"
          to={`/${activeLocale}/projects`}
        >
          ← {t('pages.project.backToProjects')}
        </Link>
        <p className="mt-16 text-sm font-medium text-green-readable">
          {t('pages.project.cookbook.eyebrow')}
        </p>
        <h1 className="mt-6 max-w-5xl text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.94] tracking-[-0.06em] text-balance">
          {t(`${project.translationKey}.title`)}
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-9 text-muted sm:text-2xl sm:leading-10">
          {t('pages.project.cookbook.introduction')}
        </p>

        {repository ? (
          <a
            className="focus-ring mt-10 inline-flex min-h-11 items-center bg-action-fill px-5 py-3 text-sm font-semibold text-action-contrast transition-colors hover:bg-action-fill-hover"
            href={repository.href}
            rel="noreferrer"
            target="_blank"
          >
            {t('content.links.github')} ↗
          </a>
        ) : null}
        <p className="mt-5 max-w-2xl text-sm leading-6 text-muted">
          {t('pages.project.cookbook.privateNote')}
        </p>

        <dl className="mt-16 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {(['role', 'year', 'access', 'stack'] as const).map((fact) => (
            <div className="bg-page py-5 sm:px-5 sm:first:pl-0" key={fact}>
              <dt className="font-mono text-xs uppercase tracking-[0.12em] text-green-readable">
                {t(`pages.project.cookbook.facts.${fact}.label`)}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-muted">
                {t(`pages.project.cookbook.facts.${fact}.value`)}
              </dd>
            </div>
          ))}
        </dl>
        <ProjectHighlights
          keys={highlightKeys}
          translationKey="pages.project.cookbook.highlights"
        />
      </header>

      {recipe ? (
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-10">
          <ProjectFigure image={recipe} />
        </div>
      ) : null}

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:py-32 lg:grid-cols-[12rem_minmax(0,1fr)] lg:px-10 lg:py-40">
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-green-readable">
          01 / 06
        </p>
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
            {t('pages.project.cookbook.context.title')}
          </h2>
          <p className="mt-7 text-lg leading-8 text-muted">
            {t('pages.project.cookbook.context.body')}
          </p>
          <p className="mt-5 text-lg leading-8 text-muted">
            {t('pages.project.cookbook.context.bodyTwo')}
          </p>
        </div>
      </section>

      <section className="bg-surface py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-10 border-t border-line pt-5 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-green-readable">
              02 / 06
            </p>
            <div>
              <h2 className="max-w-3xl text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
                {t('pages.project.cookbook.routine.title')}
              </h2>
              <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-3">
                {routineKeys.map((key, index) => (
                  <article className="bg-surface-soft p-6 sm:min-h-56 lg:p-7" key={key}>
                    <p className="font-mono text-xs text-green-readable">
                      {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-8 text-xl font-semibold">
                      {t(`pages.project.cookbook.routine.${key}.title`)}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {t(`pages.project.cookbook.routine.${key}.body`)}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-16 grid gap-10 sm:grid-cols-2 sm:items-start lg:gap-16">
                <ProjectFigure className="mx-auto max-w-sm" image={homeMobile} />
                <ProjectFigure className="mx-auto max-w-sm" image={cookMode} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:px-10 lg:py-40">
        <div className="grid gap-10 border-t border-line pt-5 lg:grid-cols-[12rem_minmax(0,1fr)]">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-green-readable">
            03 / 06
          </p>
          <div>
            <h2 className="max-w-4xl text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
              {t('pages.project.cookbook.import.title')}
            </h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted">
              {t('pages.project.cookbook.import.body')}
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
              {t('pages.project.cookbook.import.bodyTwo')}
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.48fr_1fr] lg:items-start lg:gap-16">
          <ProjectFigure image={addRecipe} />
          <ProjectFigure image={importPreview} />
        </div>
      </section>

      <section className="bg-surface py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-10 border-t border-line pt-5 lg:grid-cols-[12rem_minmax(0,1fr)]">
            <p className="font-mono text-xs font-semibold tracking-[0.16em] text-green-readable">
              04 / 06
            </p>
            <div>
              <h2 className="max-w-4xl text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
                {t('pages.project.cookbook.architecture.title')}
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">
                {t('pages.project.cookbook.architecture.description')}
              </p>
              <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                {architectureNodes.map(({ key, Icon }, index) => (
                  <li className="bg-surface-soft p-6 sm:min-h-60 lg:p-7" key={key}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex size-11 items-center justify-center bg-green-soft text-green-readable">
                        <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                      </span>
                      <p className="font-mono text-xs text-green-readable">
                        {String(index + 1).padStart(2, '0')}
                      </p>
                    </div>
                    <h3 className="mt-8 text-lg font-semibold">
                      {t(`pages.project.cookbook.architecture.${key}.title`)}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {t(`pages.project.cookbook.architecture.${key}.body`)}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 max-w-3xl text-sm leading-6 text-muted">
                {t('pages.project.cookbook.architecture.note')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-24 sm:py-32 lg:grid-cols-[12rem_minmax(0,0.75fr)_minmax(18rem,0.55fr)] lg:px-10 lg:py-40">
        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-green-readable">
          05 / 06
        </p>
        <div>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-5xl">
            {t('pages.project.cookbook.identity.title')}
          </h2>
          <p className="mt-7 text-lg leading-8 text-muted">
            {t('pages.project.cookbook.identity.body')}
          </p>
        </div>
        <ProjectFigure image={brand} />
      </section>

      <section className="bg-contact py-24 sm:py-32 lg:py-40">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:px-10">
          <p className="font-mono text-xs font-semibold tracking-[0.16em] text-green-readable">
            06 / 06
          </p>
          <div className="max-w-4xl">
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-balance">
              {t('pages.project.cookbook.outcome.title')}
            </h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted">
              {t('pages.project.cookbook.outcome.body')}
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
              {t('pages.project.cookbook.outcome.bodyTwo')}
            </p>
            {repository ? (
              <a
                className="focus-ring mt-10 inline-flex border-b border-action pb-1 text-sm font-semibold text-action-readable transition-colors hover:border-action-hover"
                href={repository.href}
                rel="noreferrer"
                target="_blank"
              >
                {t('content.links.github')} ↗
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </article>
  )
}
