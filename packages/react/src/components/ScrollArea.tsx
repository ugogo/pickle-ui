import { ScrollArea as ScrollAreaPrimitive } from '@base-ui/react/scroll-area';
import * as React from 'react';

import { tv } from '../lib/tv';
import { cn } from '../lib/utils';
import { focus } from './styles/focus';

const scrollArea = tv({
  slots: {
    base: 'relative',
    corner: 'absolute inset-e-0 bottom-0 bg-transparent',
    scrollbar: [
      'pointer-events-none absolute flex touch-none p-0.5 opacity-0 transition-opacity',
      'duration-150 select-none',
      'data-hovering:pointer-events-auto data-hovering:opacity-100',
      'data-scrolling:pointer-events-auto data-scrolling:opacity-100',
    ],
    thumb: [
      'bg-border relative rounded-full',
      'data-[orientation=horizontal]:h-1.5',
      'data-[orientation=horizontal]:w-(--scroll-area-thumb-width)',
      'data-[orientation=vertical]:h-(--scroll-area-thumb-height)',
      'data-[orientation=vertical]:w-1.5',
    ],
    viewport: ['size-full rounded-[inherit]', focus.ring],
  },
  variants: {
    orientation: {
      horizontal: { scrollbar: 'inset-x-0 bottom-0 h-2.5 items-center' },
      vertical: { scrollbar: 'inset-y-0 inset-e-0 w-2.5 justify-center' },
    },
  },
});

const styles = scrollArea();

type ScrollAreaContentProps = React.ComponentProps<typeof ScrollAreaPrimitive.Content>;
type ScrollAreaCornerProps = React.ComponentProps<typeof ScrollAreaPrimitive.Corner>;
type ScrollAreaProps = Omit<ScrollAreaRootProps, 'children'> & {
  children?: React.ReactNode;
  contentClassName?: string;
  orientation?: 'both' | 'horizontal' | 'vertical';
  viewportClassName?: string;
};
type ScrollAreaRootProps = React.ComponentProps<typeof ScrollAreaPrimitive.Root>;
type ScrollAreaScrollbarProps = React.ComponentProps<typeof ScrollAreaPrimitive.Scrollbar>;
type ScrollAreaThumbProps = React.ComponentProps<typeof ScrollAreaPrimitive.Thumb>;
type ScrollAreaViewportProps = React.ComponentProps<typeof ScrollAreaPrimitive.Viewport>;

function ScrollAreaContent(props: ScrollAreaContentProps) {
  return <ScrollAreaPrimitive.Content data-slot="scroll-area-content" {...props} />;
}

function ScrollAreaCorner({ className, ...props }: ScrollAreaCornerProps) {
  return (
    <ScrollAreaPrimitive.Corner
      className={cn(styles.corner(), className)}
      data-slot="scroll-area-corner"
      {...props}
    />
  );
}

function ScrollAreaFacade({
  children,
  contentClassName,
  orientation = 'vertical',
  viewportClassName,
  ...props
}: ScrollAreaProps) {
  const hasHorizontalScrollbar = orientation === 'horizontal' || orientation === 'both';
  const hasVerticalScrollbar = orientation === 'vertical' || orientation === 'both';

  return (
    <ScrollAreaRoot {...props}>
      <ScrollAreaViewport className={viewportClassName}>
        <ScrollAreaContent
          className={contentClassName}
          // Base UI's inline `min-width: fit-content` lets long text widen a vertical area.
          style={orientation === 'vertical' ? { minWidth: 0 } : undefined}
        >
          {children}
        </ScrollAreaContent>
      </ScrollAreaViewport>
      {hasVerticalScrollbar ? <ScrollAreaScrollbar /> : null}
      {hasHorizontalScrollbar ? <ScrollAreaScrollbar orientation="horizontal" /> : null}
      {orientation === 'both' ? <ScrollAreaCorner /> : null}
    </ScrollAreaRoot>
  );
}

function ScrollAreaRoot({ className, ...props }: ScrollAreaRootProps) {
  return (
    <ScrollAreaPrimitive.Root
      className={cn(styles.base(), className)}
      data-slot="scroll-area"
      {...props}
    />
  );
}

function ScrollAreaScrollbar({
  children,
  className,
  orientation = 'vertical',
  ...props
}: ScrollAreaScrollbarProps) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      className={cn(styles.scrollbar({ orientation }), className)}
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      {...props}
    >
      {children ?? <ScrollAreaThumb />}
    </ScrollAreaPrimitive.Scrollbar>
  );
}

function ScrollAreaThumb({ className, ...props }: ScrollAreaThumbProps) {
  return (
    <ScrollAreaPrimitive.Thumb
      className={cn(styles.thumb(), className)}
      data-slot="scroll-area-thumb"
      {...props}
    />
  );
}

function ScrollAreaViewport({ className, ...props }: ScrollAreaViewportProps) {
  return (
    <ScrollAreaPrimitive.Viewport
      className={cn(styles.viewport(), className)}
      data-slot="scroll-area-viewport"
      {...props}
    />
  );
}

/** A scrolling area that draws the same scrollbars in every browser. */
const ScrollArea = Object.assign(ScrollAreaFacade, {
  Content: ScrollAreaContent,
  Corner: ScrollAreaCorner,
  Root: ScrollAreaRoot,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
  Viewport: ScrollAreaViewport,
});

export {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
};
export type {
  ScrollAreaContentProps,
  ScrollAreaCornerProps,
  ScrollAreaProps,
  ScrollAreaRootProps,
  ScrollAreaScrollbarProps,
  ScrollAreaThumbProps,
  ScrollAreaViewportProps,
};
