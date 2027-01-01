'use client';

import { Toast as ToastPrimitive } from '@base-ui/react/toast';
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCircleCheck,
  IconInfoCircle,
} from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../lib/tv';
import { Button } from './button';
import { CloseIcon } from './helpers/close-icon';
import { Spinner } from './spinner';

type SwipeDirection = 'down' | 'left' | 'right' | 'up';

type ToastObject = ToastPrimitive.Root.ToastObject;
type ToastPosition =
  | 'bottom-center'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-center'
  | 'top-left'
  | 'top-right';
type ToastProviderProps = React.ComponentProps<typeof ToastPrimitive.Provider> & {
  /**
   * Accessible name of each toast's close button.
   * @default 'Close'
   */
  closeLabel?: string;
  /** Props for Base UI's `Toast.Portal`, such as `container`. */
  portalProps?: ToastPrimitive.Portal.Props;
  /**
   * Where the toast stack is anchored in the window.
   * @default 'bottom-right'
   */
  position?: ToastPosition;
  /**
   * Accessible name of the region that holds the toasts.
   * @default 'Notifications'
   */
  viewportLabel?: string;
};

/**
 * Global toast manager, usable outside React (`Toast.manager.add({ … })`).
 * `Toast.Provider` subscribes to it, so mount a single provider per app.
 */
const globalManager = ToastPrimitive.createToastManager();

const swipeDirections: Record<ToastPosition, SwipeDirection[]> = {
  'bottom-center': ['down'],
  'bottom-left': ['down', 'left'],
  'bottom-right': ['down', 'right'],
  'top-center': ['up'],
  'top-left': ['up', 'left'],
  'top-right': ['up', 'right'],
};

const toast = tv({
  slots: {
    // As tall as the title's line, so the buttons center on it.
    actions: 'flex h-5 shrink-0 items-center gap-1',
    base: [
      // Stack geometry, driven by Base UI's --toast-* variables and the
      // viewport's --toast-dir (-1 stacks upwards, 1 stacks downwards).
      '[--toast-expanded-y:calc(var(--toast-dir)*(var(--toast-offset-y)+var(--toast-index)*var(--toast-gap))+var(--toast-swipe-movement-y))]',
      '[--toast-gap:--spacing(3)] [--toast-peek:--spacing(3)]',
      '[--toast-scale:calc(max(0,1-(var(--toast-index)*0.1)))]',
      '[--toast-shrink:calc(1-var(--toast-scale))]',
      '[--toast-stack-height:var(--toast-frontmost-height,var(--toast-height))]',
      'absolute inset-x-0 z-[calc(1000-var(--toast-index))] h-(--toast-stack-height)',
      'select-none',
      'in-[[data-position^=bottom]]:bottom-0 in-[[data-position^=bottom]]:origin-bottom',
      'in-[[data-position^=top]]:top-0 in-[[data-position^=top]]:origin-top',
      'data-expanded:h-(--toast-height)',
      'translate-x-(--toast-swipe-movement-x)',
      'translate-y-[calc(var(--toast-swipe-movement-y)+var(--toast-dir)*(var(--toast-index)*var(--toast-peek)+var(--toast-shrink)*var(--toast-stack-height)))]',
      'scale-(--toast-scale)',
      'data-expanded:translate-y-(--toast-expanded-y) data-expanded:scale-100',
      // Longer than the motion tokens: a toast crosses 150% of its height, and the stack moves with it.
      'transition-[translate,scale,opacity,height] duration-500 ease-out-strong',
      'data-ending-style:opacity-0',
      'data-limited:opacity-0',
      'data-starting-style:translate-y-[calc(var(--toast-dir)*-150%)]',
      // Reduced motion: no travel, a fade in place, as in coss.
      'motion-reduce:transition-[opacity,height]',
      'motion-reduce:data-starting-style:opacity-0',
      '[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:translate-y-[calc(var(--toast-dir)*-150%)]',
      'data-ending-style:data-[swipe-direction=down]:translate-y-[calc(var(--toast-swipe-movement-y)+150%)]',
      'data-ending-style:data-[swipe-direction=left]:translate-x-[calc(var(--toast-swipe-movement-x)-150%)]',
      'data-ending-style:data-[swipe-direction=left]:translate-y-(--toast-expanded-y)',
      'data-ending-style:data-[swipe-direction=right]:translate-x-[calc(var(--toast-swipe-movement-x)+150%)]',
      'data-ending-style:data-[swipe-direction=right]:translate-y-(--toast-expanded-y)',
      'data-ending-style:data-[swipe-direction=up]:translate-y-[calc(var(--toast-swipe-movement-y)-150%)]',
      // Keeps the stack expanded while the pointer crosses the gap.
      'after:absolute after:inset-x-0 after:h-[calc(var(--toast-gap)+1px)]',
      'in-[[data-position^=bottom]]:after:top-full',
      'in-[[data-position^=top]]:after:bottom-full',
      'bg-popover text-popover-foreground rounded-xl border bg-clip-padding',
      'shadow-lg/5',
    ],
    body: 'flex min-w-0 flex-1 flex-col gap-0.5',
    close: 'text-muted-foreground hover:text-foreground -me-1',
    content: [
      'flex items-start gap-2.5 overflow-hidden px-3.5 py-3 transition-opacity',
      // Half the stack's move, so the text is in before the toast settles.
      'duration-250',
      'data-behind:pointer-events-none data-behind:opacity-0',
      'data-expanded:pointer-events-auto data-expanded:opacity-100',
    ],
    description: 'text-muted-foreground text-sm leading-5 text-pretty wrap-anywhere',
    icon: 'flex h-5 shrink-0 items-center [&_svg]:size-4',
    title: 'text-sm leading-5 font-medium text-pretty wrap-anywhere',
    // Above the dialogs' `z-50`, so a dialog opened after a toast doesn't cover it.
    // As tall as the front toast, which it sits behind, so its focus outline goes around that toast.
    viewport: [
      'fixed z-60 flex h-(--toast-frontmost-height) rounded-xl',
      // Clear of the notch and the home indicator of a phone.
      'left-[max(--spacing(4),env(safe-area-inset-left))]',
      'right-[max(--spacing(4),env(safe-area-inset-right))]',
      'data-[position^=bottom]:bottom-[max(--spacing(4),env(safe-area-inset-bottom))]',
      'data-[position^=top]:top-[max(--spacing(4),env(safe-area-inset-top))]',
      'data-[position^=bottom]:[--toast-dir:-1] data-[position^=top]:[--toast-dir:1]',
      // Narrower than the window from `sm`: the margins of `position` then set its side.
      'sm:max-w-90',
    ],
  },
  variants: {
    position: {
      'bottom-center': { viewport: 'mx-auto' },
      'bottom-left': { viewport: 'mr-auto' },
      'bottom-right': { viewport: 'ml-auto' },
      'top-center': { viewport: 'mx-auto' },
      'top-left': { viewport: 'mr-auto' },
      'top-right': { viewport: 'ml-auto' },
    },
    // The same pulse under two names, as an animation restarts only when its name changes.
    pulse: {
      even: { base: 'motion-safe:animate-toast-update-even' },
      none: '',
      odd: { base: 'motion-safe:animate-toast-update-odd' },
    },
  },
});

const styles = toast();

const toastIcons: Record<string, React.ReactNode> = {
  error: <IconAlertCircle className="text-destructive-subtle-foreground" />,
  info: <IconInfoCircle className="text-info-subtle-foreground" />,
  loading: <Spinner aria-hidden className="text-muted-foreground" />,
  success: <IconCircleCheck className="text-success-subtle-foreground" />,
  warning: <IconAlertTriangle className="text-warning-subtle-foreground" />,
};

/** `updateKey` counts the updates of a toast. */
function pulseOf(updateKey = 0) {
  if (updateKey === 0) return 'none';

  return updateKey % 2 === 0 ? 'even' : 'odd';
}

function ToastList({ closeLabel, position }: { closeLabel: string; position: ToastPosition }) {
  const { toasts } = ToastPrimitive.useToastManager();

  return toasts.map((toast) => (
    <ToastRoot
      closeLabel={closeLabel}
      key={toast.id}
      swipeDirection={swipeDirections[position]}
      toast={toast}
    />
  ));
}

/**
 * Mount once near the root of the app. Renders `children` plus the portalled
 * viewport that stacks toasts added through `Toast.manager` or
 * `Toast.useToast()`. A toast's `type` (`success`, `error`, `warning`,
 * `info`, `loading`) picks its icon.
 */
function ToastProvider({
  children,
  closeLabel = 'Close',
  portalProps,
  position = 'bottom-right',
  toastManager = globalManager,
  viewportLabel = 'Notifications',
  ...props
}: ToastProviderProps) {
  return (
    <ToastPrimitive.Provider toastManager={toastManager} {...props}>
      {children}
      <ToastPrimitive.Portal {...portalProps}>
        <ToastPrimitive.Viewport
          aria-label={viewportLabel}
          className={styles.viewport({ position })}
          data-position={position}
          data-slot="toast-viewport"
        >
          <ToastList closeLabel={closeLabel} position={position} />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
}

function ToastRoot({
  closeLabel,
  swipeDirection,
  toast,
}: {
  closeLabel: string;
  swipeDirection: SwipeDirection[];
  toast: ToastObject;
}) {
  const icon = toast.type ? toastIcons[toast.type] : undefined;

  return (
    <ToastPrimitive.Root
      className={styles.base({ pulse: pulseOf(toast.updateKey) })}
      data-slot="toast"
      swipeDirection={swipeDirection}
      toast={toast}
    >
      <ToastPrimitive.Content className={styles.content()}>
        {icon ? (
          <div aria-hidden className={styles.icon()} data-slot="toast-icon">
            {icon}
          </div>
        ) : null}
        <div className={styles.body()}>
          <ToastPrimitive.Title className={styles.title()} data-slot="toast-title" />
          <ToastPrimitive.Description
            className={styles.description()}
            data-slot="toast-description"
          />
        </div>
        <div className={styles.actions()}>
          <ToastPrimitive.Action
            data-slot="toast-action"
            render={<Button size="xs" variant="outline" />}
          />
          <ToastPrimitive.Close
            aria-label={closeLabel}
            className={styles.close()}
            data-slot="toast-close"
            render={<Button size="icon-xs" variant="ghost" />}
          >
            <CloseIcon />
          </ToastPrimitive.Close>
        </div>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  );
}

/**
 * Returns the toast manager of the nearest `Toast.Provider`: `add`, `close`,
 * `update`, `promise` and the current `toasts`.
 */
function useToast() {
  return ToastPrimitive.useToastManager();
}

/** A short message that reports a result, stacked in a corner of the window. */
const Toast = {
  manager: globalManager,
  Provider: ToastProvider,
  useToast,
};

export { Toast };
export type { ToastProviderProps };
