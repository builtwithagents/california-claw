import type { Metadata } from 'next'
import MachineHelpForm from '@/components/MachineHelpForm'

export const metadata: Metadata = {
  title: 'Report a Machine Problem — California Claw',
  description:
    'Is a California Claw machine out of prizes, stuck, or not working? Tell us which one and what happened, or text (510) 506-4159.',
  alternates: { canonical: '/help' },
}

const link = 'font-bold underline decoration-brand-gold decoration-2 underline-offset-4'

/** Most people land here on a phone, from the QR sticker, standing at the machine. */
export default function HelpPage() {
  return (
    <>
      <section className="bg-brand-navy text-white border-b-[6px] border-brand-gold">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 lg:pt-28 pb-12 lg:pb-20 grid lg:grid-cols-[1fr_minmax(0,520px)] gap-7 lg:gap-16 items-start">
          <div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-[1.02] tracking-tight">
              Something wrong with a machine?
            </h1>
            <p className="mt-3 lg:mt-5 text-lg text-white/75 leading-relaxed">
              Tell us here. Or text us:{' '}
              <a href="sms:+15105064159" className={`${link} text-white whitespace-nowrap`}>
                (510) 506-4159
              </a>
            </p>
          </div>
          <div className="mr-[10px]">
            <MachineHelpForm />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-3xl font-extrabold text-brand-navy">
            Host a machine and need something?
          </h2>
          <p className="mt-3 text-lg text-brand-navy/75 leading-relaxed">
            Call or text{' '}
            <a href="tel:+15105064159" className={`${link} text-brand-navy`}>
              (510) 506-4159
            </a>{' '}
            or email{' '}
            <a href="mailto:team@californiaclaw.com" className={`${link} text-brand-navy`}>
              team@californiaclaw.com
            </a>
            . Open daily, 9am to 9pm.
          </p>
        </div>
      </section>
    </>
  )
}
