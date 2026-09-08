import { useTranslation } from 'react-i18next'

import { ContactSection } from '../components/home/ContactSection'
import { FeaturedWork } from '../components/home/FeaturedWork'
import { HomeHero } from '../components/home/HomeHero'
import { HomeProfile } from '../components/home/HomeProfile'
import { usePageMeta } from '../utils/usePageMeta'

export function HomePage() {
  const { t } = useTranslation()
  usePageMeta(t('pages.home.metaTitle'), t('pages.home.metaDescription'))

  return (
    <>
      <HomeHero />
      <FeaturedWork />
      <HomeProfile />
      <ContactSection />
    </>
  )
}
