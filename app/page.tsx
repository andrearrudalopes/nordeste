import { HomeSearch } from '@/components/home/home-search'
import {
  FeaturedProducts,
  FooterBadges,
  HomeCategories,
  HomeHero,
  ProTip,
  QuickAccess,
  SupportBanner,
} from '@/components/home/home-sections'
import { InstallBanner } from '@/components/home/install-banner'
import { PageContainer } from '@/components/shared/ui'

export default function HomePage() {
  return (
    <>
      <InstallBanner />
      <PageContainer>
        <HomeHero />
        <HomeSearch />
        <HomeCategories />
        <QuickAccess />
        <ProTip />
        <FeaturedProducts />
        <SupportBanner />
        <FooterBadges />
      </PageContainer>
    </>
  )
}
