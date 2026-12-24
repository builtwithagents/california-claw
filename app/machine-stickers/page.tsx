import type { Metadata } from 'next'
import QRCode from 'qrcode'
import { helpUrl, machineCodes } from '@/lib/machineCodes'

export const metadata: Metadata = {
  title: 'Machine stickers',
  description: 'Print sheet of QR stickers for California Claw machines.',
  robots: { index: false, follow: false },
}

/** Print sheet: nine stickers to a US Letter page, one machine code each. */
const printCss = `
@page { size: letter; margin: 0.4in; }
.sticker-sheet { display: grid; grid-template-columns: repeat(3, 2.5in); gap: 0.05in; }
.sticker { width: 2.5in; height: 3.3in; break-inside: avoid; }
.sticker svg { width: 1.45in; height: 1.45in; display: block; }
@media print {
  body > header, body > footer, .screen-only { display: none !important; }
  .sticker-page { padding: 0 !important; }
}
`

export default async function MachineStickersPage() {
  const stickers = await Promise.all(
    machineCodes.map(async (code) => ({
      code,
      svg: await QRCode.toString(helpUrl(code), { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }),
    }))
  )

  return (
    <div className="sticker-page bg-white px-4 pt-28 pb-16 overflow-x-auto">
      <style dangerouslySetInnerHTML={{ __html: printCss }} />
      <div className="screen-only max-w-3xl mb-8">
        <h1 className="font-display text-3xl font-extrabold text-brand-navy">Machine stickers</h1>
        <p className="mt-2 text-brand-navy/75">
          Print at 100% on sticker paper. Put one code on each machine and note which machine has
          which code, so a report tells you where to go.
        </p>
      </div>
      <div className="sticker-sheet">
        {stickers.map(({ code, svg }) => (
          <div
            key={code}
            className="sticker bg-white border-[3px] border-brand-navy text-brand-navy flex flex-col items-center justify-between text-center px-2 py-3"
          >
            <p className="font-display text-lg font-extrabold leading-tight">
              Problem with this machine?
            </p>
            <div dangerouslySetInnerHTML={{ __html: svg }} />
            <div>
              <p className="text-sm font-bold">Scan to tell us</p>
              <p className="text-xs">or text (510) 506-4159</p>
              <p className="mt-1 text-[10px]">californiaclaw.com/help · {code}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
