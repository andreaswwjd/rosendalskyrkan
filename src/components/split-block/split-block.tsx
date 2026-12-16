import './split-block.css';

import type { ReactNode } from 'react';

import { Reveal } from '@/lib/animations/reveal';
import { cn } from '@/lib/utils';

export interface SplitBlockProps {
  ground: string;
  media: ReactNode;
  side?: 'left' | 'right';
  text?: ReactNode;
  byline?: ReactNode | string;
  ink?: string;
  shape?: ReactNode;
  variant?: 'ruled' | 'full';
  action?: ReactNode;
  edge?: 'straight' | 'diagonal';
  className?: string;
}

function FullSplitBlock( { ground, media, side = 'left', text, byline, ink, action, edge = 'straight', className = '' }: SplitBlockProps ) {
  return (
    <section data-header="solid" className={ cn( 'grid grid-cols-1 md:grid-cols-2 md:landscape:min-h-svh ', className ) } style={ { backgroundColor: ground, color: ink } }>
      <div className={ cn( 'flex flex-col items-center justify-between gap-16 px-[var(--grid-margin)] pb-12 pt-[calc(var(--site-header-height)_+_3rem)] text-center', side === 'right' && 'md:order-2' ) }>
        <span aria-hidden="true" />
        <Reveal order={ 2 } className="flex flex-col gap-7">
          { text && <Reveal as="h2" variant="rise" className="m-0 text-h1 max-sm:text-h2">{ text }</Reveal> }
          { byline && <Reveal as="p" variant="rise" className="text-left m-0 text-large max-w-[30ch]  px-[var(--grid-margin-base)] mx-auto">{ byline }</Reveal> }
        </Reveal>
        { action ? <Reveal order={ 2 } variant="rise">{ action }</Reveal> : <span aria-hidden="true" /> }
      </div>
      <div className={ cn( 'split-block-photo md:portrait:self-center', edge === 'straight' && 'p-[15px]' ) } data-edge={ edge } data-side={ side }>
        <div className="relative aspect-[4/5] md:aspect-[4/6] overflow-hidden md:landscape:aspect-auto md:landscape:h-full [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">
          { media }
        </div>
      </div>
    </section>
  );
}

export function SplitBlock( props: SplitBlockProps ) {
  const { ground, media, side = 'left', text, byline, ink, shape, variant = 'ruled', className = '' } = props;
  if ( variant === 'full' ) {
    return <FullSplitBlock { ...props } />;
  }
  return (
    <section data-header="solid" className={ cn( 'bg-background px-[var(--grid-margin)] py-10 text-foreground', className ) }>
      <hr className="m-0 mb-10 h-px border-0 bg-current opacity-20" />
      <Reveal className="grid grid-cols-1 md:portrait:grid-cols-2 lg:grid-cols-2 lg:landscape:aspect-[1356/757]">
        <div className={ cn( 'flex aspect-[4/5] flex-col items-center justify-center gap-8 p-10 lg:landscape:aspect-auto', side === 'right' && 'md:portrait:order-2 lg:order-2' ) } style={ { backgroundColor: ground, color: ink } }>
          { shape && <Reveal order={ 2 } variant="rise" className="size-20">{ shape }</Reveal> }
          { text && <Reveal as="p" order={ 3 } variant="rise" className="type-heading m-0 max-w-[34rem] text-center text-h2">{ text }</Reveal> }
          { byline && <Reveal as="p" order={ 4 } variant="rise" className="m-0 text-large max-w-[30ch] text-center">{ byline }</Reveal> }
        </div>
        <div className="relative aspect-[4/5] overflow-hidden md:portrait:self-center lg:landscape:aspect-auto [&>img]:absolute [&>img]:inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover">{ media }</div>
      </Reveal>
    </section>
  );
}
