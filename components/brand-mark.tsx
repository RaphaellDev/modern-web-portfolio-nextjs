import Image from 'next/image'
import { BRAND } from '@/lib/config'
import { cn } from '@/lib/utils'

export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-md border font-display text-lg font-semibold tracking-tight', className)}>
      {BRAND.logo ? (
        <Image src={BRAND.logo} alt="" width={40} height={40} className="size-full object-contain" />
      ) : (
        BRAND.mark
      )}
    </span>
  )
}
