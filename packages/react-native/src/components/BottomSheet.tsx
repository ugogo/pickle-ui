import { BottomSheet as ExpoBottomSheet, Host, RNHostView, type SnapPoint } from '@expo/ui';
import { createContext, use, useMemo } from 'react';
import { Platform, ScrollView, useWindowDimensions, View } from 'react-native';

import { useColorToken } from '../hooks/useColorToken';
import { tv } from '../lib/tv';
import { Button, type ButtonProps } from './Button';
import { useControllableState } from './helpers/useControllableState';
import { Text, type TextProps } from './Text';

const bottomSheet = tv({
  slots: {
    closeButton: 'absolute inset-e-3 top-1',
    closeIcon: 'size-4 items-center justify-center opacity-80',
    closeIconFall: 'bg-foreground absolute h-[1.5px] w-4 -rotate-45 rounded-full',
    closeIconRise: 'bg-foreground absolute h-[1.5px] w-4 rotate-45 rounded-full',
    content: '',
    footer: 'border-border bg-muted/72 flex-col-reverse gap-2 border-t px-6 py-4',
    grabber: 'web:cursor-grab h-5 shrink-0 items-center pt-1.5',
    grabberBar: 'bg-foreground/25 h-[5px] w-9 rounded-full',
    // A shorter top than the web's: the sheet's grabber sits above it.
    header: 'gap-1.5 px-6 pt-1 pb-6',
    // Pulled 4pt into the header's padding and padded back, so a field's 3pt
    // focus ring at the top isn't clipped by the scroll view.
    panel: '-mt-1 shrink',
    panelContent: 'px-6 pt-1 pb-6',
    title: 'font-heading leading-snug font-medium',
  },
  variants: {
    hasCloseButton: {
      true: { header: 'pe-12' },
    },
    hasSnapPoints: {
      false: { panel: 'grow-0' },
      true: { panel: 'grow' },
    },
    // What sets the content's height: itself, the sheet, or the snap point in points (`points`).
    height: {
      content: { content: 'shrink' },
      points: {},
      sheet: { content: 'h-0 grow' },
    },
  },
});

const styles = bottomSheet();

type BottomSheetContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  snapPoints?: readonly number[];
};
/** The DOM members the web fix uses: the package compiles without the DOM lib. */
type WebAnimationEvent = { animationName: string; target: unknown };

type WebElement = {
  addEventListener: (type: 'animationend', listener: (event: WebAnimationEvent) => void) => void;
  closest: (selector: string) => null | WebElement;
  removeEventListener: (type: 'animationend', listener: (event: WebAnimationEvent) => void) => void;
  style: { animation: string; transform: string };
};

const BottomSheetContext = createContext<BottomSheetContextValue | null>(null);
/** Whether the content shows its close button, which the header keeps clear of. */
const BottomSheetCloseButtonContext = createContext(false);

export type BottomSheetCloseProps = ButtonProps;

export type BottomSheetContentProps = React.ComponentProps<typeof View> & {
  /** Accessible name of the close icon button. Defaults to `"Close"`. */
  closeLabel?: string;
  /**
   * Renders a close icon button in the top-right corner. Defaults to `false`.
   */
  showCloseButton?: boolean;
};

export type BottomSheetDescriptionProps = Omit<TextProps, 'tone' | 'variant'>;
export type BottomSheetFooterProps = React.ComponentProps<typeof View>;
export type BottomSheetHeaderProps = React.ComponentProps<typeof View>;
export type BottomSheetPanelProps = React.ComponentProps<typeof ScrollView>;
export type BottomSheetProps = {
  children?: React.ReactNode;
  /** Whether the sheet is initially open. Defaults to `false`. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Whether the sheet is open. Use with `onOpenChange` to control it. */
  open?: boolean;
  /**
   * Heights the sheet rests at, as Base UI's: a number from 0 to 1 is a
   * fraction of the screen's height, a larger one a height in points. Android's
   * sheet is as tall as the largest and can also rest at half the screen.
   * Without them, the sheet sizes to its content.
   */
  snapPoints?: readonly number[];
};
export type BottomSheetTitleProps = Omit<TextProps, 'tone' | 'variant'>;
export type BottomSheetTriggerProps = ButtonProps;

function BottomSheetClose({ onPress, ...props }: BottomSheetCloseProps) {
  const { setOpen } = useBottomSheet('Close');

  return (
    <Button
      onPress={(event) => {
        onPress?.(event);
        setOpen(false);
      }}
      {...props}
    />
  );
}

/**
 * The bottom sheet, presented through Expo UI's `BottomSheet`: SwiftUI's sheet
 * on iOS, Material's on Android, a `<dialog>` on the web. The system draws the
 * sheet's shape, grabber and backdrop, follows the finger and sizes the sheet
 * to its content, or to the sheet's `snapPoints`. On the web, the grabber is
 * this component's, placed like iOS's.
 */
function BottomSheetContent({
  children,
  className,
  closeLabel = 'Close',
  showCloseButton = false,
  style,
  ...props
}: BottomSheetContentProps) {
  const { open, setOpen, snapPoints } = useBottomSheet('Content');
  const background = useColorToken('popover');
  const { height: windowHeight, width: windowWidth } = useWindowDimensions();
  // Material sizes its sheet to the content, so on Android the content takes
  // the largest snap point's height; elsewhere it fills the sheet. Without snap
  // points, it shrinks to the sheet's max height and `BottomSheet.Panel` scrolls.
  const androidHeight =
    Platform.OS === 'android' && snapPoints
      ? Math.max(...snapPoints.map((point) => toHeight(point, windowHeight)))
      : undefined;
  const height = !snapPoints ? 'content' : androidHeight === undefined ? 'sheet' : 'points';
  const content = (
    <View
      aria-modal
      className={styles.content({ className, height })}
      style={[androidHeight === undefined ? null : { height: androidHeight }, style]}
      {...props}
    >
      <BottomSheetCloseButtonContext value={showCloseButton}>
        {children}
      </BottomSheetCloseButtonContext>
      {showCloseButton ? (
        <Button
          accessibilityLabel={closeLabel}
          className={styles.closeButton()}
          onPress={() => setOpen(false)}
          size="icon-sm"
          variant="ghost"
        >
          <CloseIcon />
        </Button>
      ) : null}
    </View>
  );

  const sheet = (
    <ExpoBottomSheet
      containerColor={background}
      // The parts pad themselves. On iOS the top clears the grabber drawn over
      // the content and, with the header's 4pt, matches the web header's 24px;
      // the web's grabber row is the same 20px, and Material's has its own.
      contentPadding={Platform.OS === 'ios' ? { top: 20 } : 0}
      isPresented={open}
      // A swipe, a tap on the backdrop or Android's back button.
      onDismiss={() => setOpen(false)}
      // The web draws its own grabber, where iOS draws the system's.
      showDragIndicator={Platform.OS !== 'web'}
      snapPoints={snapPoints?.map(toSnapPoint)}
    >
      {Platform.OS === 'web' ? (
        <>
          <View aria-hidden className={styles.grabber()} ref={keepWebSheetDraggable}>
            <View className={styles.grabberBar()} />
          </View>
          {content}
        </>
      ) : (
        // SwiftUI and Compose lay out what they host: the content takes the
        // sheet's width, and its height from itself or from the snap point.
        <RNHostView
          matchContents={snapPoints && androidHeight === undefined ? false : { vertical: true }}
        >
          {content}
        </RNHostView>
      )}
    </ExpoBottomSheet>
  );

  if (Platform.OS !== 'ios') {
    return sheet;
  }

  return (
    // The sheet's own Host has no width: the content would lay out once
    // without one, and text there would never wrap. Sized to the window, as
    // Expo UI's community bottom sheet does.
    <Host pointerEvents="none" style={{ position: 'absolute', width: windowWidth }}>
      {sheet}
    </Host>
  );
}

function BottomSheetDescription({ className, ...props }: BottomSheetDescriptionProps) {
  return <Text className={className} tone="muted" variant="body" {...props} />;
}

/** The sheet keeps its content above the home indicator, so no bottom inset. */
function BottomSheetFooter({ className, ...props }: BottomSheetFooterProps) {
  return <View className={styles.footer({ className })} {...props} />;
}

function BottomSheetHeader({ className, ...props }: BottomSheetHeaderProps) {
  const hasCloseButton = use(BottomSheetCloseButtonContext);

  return <View className={styles.header({ className, hasCloseButton })} {...props} />;
}

/**
 * The scrolling body between the header and the footer. With snap points, it
 * fills the height they leave.
 */
function BottomSheetPanel({
  className,
  contentContainerClassName,
  ...props
}: BottomSheetPanelProps) {
  const { snapPoints } = useBottomSheet('Panel');

  return (
    <ScrollView
      className={styles.panel({ className, hasSnapPoints: Boolean(snapPoints) })}
      contentContainerClassName={styles.panelContent({ className: contentContainerClassName })}
      keyboardShouldPersistTaps="handled"
      {...props}
    />
  );
}

function BottomSheetRoot({
  children,
  defaultOpen = false,
  onOpenChange,
  snapPoints,
  ...props
}: BottomSheetProps) {
  const [open, setOpen] = useControllableState(props.open, defaultOpen, onOpenChange);
  const value = useMemo(
    // An empty list is no snap points, as Expo UI reads it.
    () => ({
      open,
      setOpen,
      snapPoints: snapPoints?.length ? snapPoints : undefined,
    }),
    [open, setOpen, snapPoints],
  );

  return <BottomSheetContext value={value}>{children}</BottomSheetContext>;
}

function BottomSheetTitle({ className, ...props }: BottomSheetTitleProps) {
  return <Text className={styles.title({ className })} variant="h4" {...props} />;
}

function BottomSheetTrigger({ onPress, ...props }: BottomSheetTriggerProps) {
  const { setOpen } = useBottomSheet('Trigger');

  return (
    <Button
      onPress={(event) => {
        onPress?.(event);
        setOpen(true);
      }}
      {...props}
    />
  );
}

/** The web's `IconX`, drawn with two bars: the package ships no icon set. */
function CloseIcon() {
  return (
    <View className={styles.closeIcon()}>
      <View className={styles.closeIconRise()} />
      <View className={styles.closeIconFall()} />
    </View>
  );
}

/**
 * Expo UI's web sheet holds its enter animation's last frame over an inline
 * `translateY(100%)`, and an animation outranks the inline `translateY` a
 * downward drag writes, so the sheet stayed put under the pointer. Once the
 * sheet is in, both go and the drag shows.
 */
function keepWebSheetDraggable(node: unknown) {
  const panel = (node as null | WebElement)?.closest('[data-expo-ui-bottom-sheet-panel]');
  if (!panel) return;

  const onAnimationEnd = (event: WebAnimationEvent) => {
    if (event.target !== panel || event.animationName !== 'expo-ui-sheet-in') {
      return;
    }
    panel.style.animation = '';
    panel.style.transform = '';
  };
  panel.addEventListener('animationend', onAnimationEnd);
  return () => panel.removeEventListener('animationend', onAnimationEnd);
}

/** A snap point's height in points: a fraction up to 1, points beyond. */
function toHeight(snapPoint: number, windowHeight: number) {
  return snapPoint <= 1 ? snapPoint * windowHeight : snapPoint;
}

/** A snap point as Expo UI takes it: a fraction up to 1, points beyond. */
function toSnapPoint(snapPoint: number): SnapPoint {
  return snapPoint <= 1 ? { fraction: snapPoint } : { height: snapPoint };
}

function useBottomSheet(part: string) {
  const context = use(BottomSheetContext);
  if (!context) throw new Error(`BottomSheet.${part} must be inside a BottomSheet.`);
  return context;
}

/** A sheet that slides up from the bottom of the screen, for a short task. */
const BottomSheet = Object.assign(BottomSheetRoot, {
  Close: BottomSheetClose,
  Content: BottomSheetContent,
  Description: BottomSheetDescription,
  Footer: BottomSheetFooter,
  Header: BottomSheetHeader,
  Panel: BottomSheetPanel,
  Title: BottomSheetTitle,
  Trigger: BottomSheetTrigger,
});

export { BottomSheet };
