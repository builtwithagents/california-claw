/**
 * One code per machine, printed on its sticker and carried in the QR link so a
 * report from /help names the machine without the visitor typing anything.
 */
export const machineCodes: string[] = Array.from(
  { length: 24 },
  (_, i) => `CC-${String(i + 1).padStart(2, '0')}`,
)

export const helpUrl = (code: string) => `https://californiaclaw.com/help?m=${code}`
