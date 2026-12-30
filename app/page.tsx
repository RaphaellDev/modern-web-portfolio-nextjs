import { BeforeAfterSection } from '@/components/before-after-section'
import { CtaSection } from '@/components/cta-section'
import { Differentials } from '@/components/differentials'
import { Faq } from '@/components/faq'
import { FinderSection } from '@/components/finder-section'
import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TrustStrip } from '@/components/trust-strip'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { WhatsAppPreviewDialog } from '@/components/whatsapp-preview-dialog'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustStrip />
        <FinderSection />
        <BeforeAfterSection />
        <Services />
        <Gallery />
        <Differentials />
        <Faq />
        <CtaSection />
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <WhatsAppPreviewDialog />
    </>
  )
}
