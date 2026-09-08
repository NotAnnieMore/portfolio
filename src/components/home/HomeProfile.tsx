import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { education } from '../../data/education'
import { experience } from '../../data/experience'
import { skillGroups } from '../../data/skills'
import { isSupportedLocale } from '../../i18n/locales'
import { formatDateRange } from '../../utils/formatDateRange'

export function HomeProfile() {
  const { t } = useTranslation()
  const { locale } = useParams()
  const activeLocale = isSupportedLocale(locale) ? locale : 'en'

  return (
    <section className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[82rem] px-6 lg:px-10">
        <header className="max-w-4xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-action-readable">
            {t('pages.home.profile.label')}
          </p>
          <h2 className="mt-5 text-[clamp(2.75rem,5.5vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.055em] text-balance">
            {t('pages.home.profile.title')}
          </h2>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
            {t('pages.home.profile.description')}
          </p>
        </header>

        <div className="mt-16 grid border-y border-line lg:grid-cols-[1.05fr_0.9fr_1.05fr]">
          <section className="py-9 lg:border-r lg:border-line lg:pr-10">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-green-readable">
              {t('pages.home.profile.experience')}
            </h3>
            <ol className="mt-8 space-y-8">
              {experience.slice(0, 2).map((item) => (
                <li key={item.id}>
                  <p className="text-xs font-semibold text-action-readable">
                    {formatDateRange(
                      item.startDate,
                      item.endDate,
                      activeLocale,
                      t('content.dates.present'),
                    )}
                  </p>
                  <h4 className="mt-2 font-semibold leading-6">
                    {t(`${item.translationKey}.role`)}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {item.organisation}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="border-t border-line py-9 lg:border-r lg:border-t-0 lg:px-10">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-green-readable">
              {t('pages.home.profile.tools')}
            </h3>
            <ul className="mt-8 divide-y divide-line">
              {skillGroups.map((group) => (
                <li className="py-3 first:pt-0" key={group.id}>
                  <p className="text-sm font-semibold leading-6">
                    {t(group.labelKey)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-line py-9 lg:border-t-0 lg:pl-10">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-green-readable">
              {t('pages.home.profile.education')}
            </h3>
            <ol className="mt-8 space-y-8">
              {education.slice(0, 2).map((item) => (
                <li key={item.id}>
                  <p className="text-xs font-semibold text-action-readable">
                    {formatDateRange(
                      item.startDate,
                      item.endDate,
                      activeLocale,
                      t('content.dates.present'),
                    )}
                  </p>
                  <h4 className="mt-2 font-semibold leading-6">
                    {t(item.translationKey)}
                  </h4>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {item.institution}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold">
          <Link
            className="focus-ring border-b border-action pb-1"
            to={`/${activeLocale}/about`}
          >
            {t('pages.home.profile.about')} →
          </Link>
          <Link
            className="focus-ring border-b border-line-strong pb-1"
            to={`/${activeLocale}/cv`}
          >
            {t('pages.home.actions.viewCv')}
          </Link>
        </div>
      </div>
    </section>
  )
}
