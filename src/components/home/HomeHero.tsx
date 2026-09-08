import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { isSupportedLocale } from '../../i18n/locales'

export function HomeHero() {
  const { t } = useTranslation()
  const { locale } = useParams()
  const activeLocale = isSupportedLocale(locale) ? locale : 'en'

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-[82rem] px-6 lg:px-10">
        <div className="lg:grid lg:grid-cols-[9rem_minmax(0,1fr)]">
          <aside className="hidden border-r border-line py-16 pr-7 lg:flex lg:flex-col lg:justify-between">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-action-readable">
              IC — 2026
            </p>
            <p className="whitespace-pre-line font-mono text-xs uppercase leading-6 tracking-[0.14em] text-muted">
              {t('pages.home.hero.disciplines')}
            </p>
          </aside>

          <div>
            <div className="grid gap-6 pb-8 pt-16 sm:pt-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(23rem,0.72fr)] lg:gap-8 lg:pb-0 lg:pl-12 lg:pt-20">
              <div className="relative z-20 max-w-4xl lg:pb-16">
                <p className="mb-7 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-green-readable lg:hidden">
                  {t('pages.home.hero.disciplines').replaceAll('\n', ' · ')}
                </p>
                <h1 className="text-[clamp(2.45rem,5vw,4.5rem)] font-semibold leading-[1.01] tracking-[-0.048em] text-balance">
                  {t('pages.home.hero.title')}
                </h1>
                <p className="mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
                  {t('pages.home.hero.introduction')}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5">
                  <Link
                    className="focus-ring inline-flex min-h-11 items-center bg-action-fill px-5 py-3 text-sm font-semibold text-action-contrast transition-colors hover:bg-action-fill-hover"
                    to={`/${activeLocale}/projects`}
                  >
                    {t('pages.home.actions.viewProjects')}
                  </Link>
                  <Link
                    className="focus-ring border-b border-ink pb-1 text-sm font-semibold"
                    to={`/${activeLocale}/cv`}
                  >
                    {t('pages.home.actions.viewCv')}
                  </Link>
                </div>
              </div>

              <figure className="relative -mt-8 h-[23rem] overflow-hidden sm:mt-0 sm:h-[31rem] lg:h-[35rem] lg:overflow-visible">
                <img
                  alt={t('pages.home.hero.illustrationAlt')}
                  className="absolute inset-x-0 bottom-0 z-10 h-full w-full object-contain lg:-bottom-4 lg:left-[54%] lg:right-auto lg:h-[108%] lg:w-auto lg:max-w-none lg:-translate-x-1/2 xl:left-[58%]"
                  decoding="async"
                  fetchPriority="high"
                  height="1200"
                  src="/images/decor/hero-workspace.webp"
                  width="800"
                />
                <figcaption className="editorial-note absolute bottom-[-31px] right-0 z-20 hidden max-w-40 text-lg leading-6 text-ink min-[1400px]:block">
                  {t('pages.home.hero.annotation')}
                </figcaption>
              </figure>
            </div>

            <div className="grid border-t border-line text-sm sm:grid-cols-3 lg:ml-12">
              <p className="border-b border-line py-5 text-muted sm:border-b-0 sm:border-r sm:pr-6">
                {t('pages.home.hero.location')}
              </p>
              <p className="border-b border-line py-5 text-muted sm:border-b-0 sm:border-r sm:px-6">
                TypeScript · React · Next.js
              </p>
              <p className="py-5 text-muted sm:pl-6">
                Python · Data · Machine Learning
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
