import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { profileLinks } from '../../data/links'
import { isSupportedLocale } from '../../i18n/locales'

const linkedInLink = profileLinks.find((link) => link.id === 'linkedin')
const githubLink = profileLinks.find((link) => link.id === 'github')

export function ContactSection() {
  const { t } = useTranslation()
  const { locale } = useParams()
  const activeLocale = isSupportedLocale(locale) ? locale : 'en'

  return (
    <section className="relative overflow-hidden border-t border-line bg-contact py-20 text-ink sm:py-28 lg:py-32">
      <img
        alt=""
        aria-hidden="true"
        className="botanical-accent pointer-events-none absolute -bottom-10 -right-12 hidden w-[50rem] max-w-[52vw] select-none lg:block xl:w-[54rem]"
        decoding="async"
        height="600"
        loading="lazy"
        src="/images/decor/botanical-corner-v2.webp"
        width="900"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid gap-10 border-t border-line-strong pt-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-green-readable">
              {t('pages.home.contact.label')}
            </p>
            <p className="mt-5 font-mono text-xs uppercase leading-6 tracking-[0.14em] text-muted">
              LinkedIn · CV · GitHub
            </p>
          </div>
          <div className="max-w-3xl">
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-balance">
              {t('pages.home.contact.title')}
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              {t('pages.home.contact.description')}
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 text-sm font-semibold">
              {linkedInLink ? (
                <a
                  className="focus-ring border-b border-action pb-1 text-action-readable transition-colors hover:border-action-hover"
                  href={linkedInLink.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {t('content.links.linkedin')} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              <Link
                className="focus-ring border-b border-line-strong pb-1 transition-colors hover:border-action"
                to={`/${activeLocale}/cv`}
              >
                {t('pages.home.actions.viewCv')}
              </Link>
              {githubLink ? (
                <a
                  className="focus-ring border-b border-line-strong pb-1 transition-colors hover:border-action"
                  href={githubLink.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  {t('content.links.github')} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
