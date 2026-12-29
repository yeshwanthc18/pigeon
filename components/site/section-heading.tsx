import { cn } from '@/lib/utils';

export function SectionHeading({ eyebrow, title, align = 'left', className }: { eyebrow: string; title: string; align?: 'left' | 'center'; className?: string }) {
  return <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
    <div className={cn('eyebrow', align === 'center' && 'justify-center')}>{eyebrow}</div>
    <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[.98] md:text-6xl">{title}</h2>
  </div>;
}
