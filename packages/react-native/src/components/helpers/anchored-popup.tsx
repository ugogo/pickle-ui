import { type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  Platform,
  useWindowDimensions,
  View,
  type ViewInstance,
  type ViewProps,
} from 'react-native';

import { DialogPopup } from './dialog-motion';
import { usePresence } from './motion';

/** The gap between the anchor and the popup, as the web's `sideOffset`. */
const OFFSET = 4;
/** Keeps the popup off the screen's and the keyboard's edges. */
const INSET = 8;
/** The web's `max-h-92`. */
const MAX_HEIGHT = 368;
/** With less room than this under the anchor, the popup opens on its roomier side. */
const MIN_HEIGHT = 160;

type Place = {
  /** From the layer's bottom to the anchor's top. */
  bottom: number;
  /** The layer's. */
  height: number;
  left: number;
  /** From the anchor's bottom to the window's top, which the keyboard's position starts from. */
  screenBottom: number;
  /** From the layer's top to the anchor's bottom. */
  top: number;
  width: number;
};

/**
 * A popup that follows its anchor while the screen scrolls or the keyboard moves it. Unlike
 * `@rn-primitives`' popups, it measures again on every frame and lays nothing over the screen, so
 * the anchor keeps its focus and the screen its scroll.
 */
export function AnchoredPopup({
  anchorRef,
  children,
  ...props
}: Omit<ViewProps, 'style'> & {
  anchorRef: RefObject<null | ViewInstance>;
  children: ReactNode;
}) {
  const layerRef = useRef<ViewInstance>(null);
  const place = usePlace(anchorRef, layerRef);
  const [isFilled, setFilled] = useState(false);
  const keyboardTop = useKeyboardTop();
  const { height: windowHeight } = useWindowDimensions();
  const { progress } = usePresence(place !== null && isFilled, { enter: 'normal', exit: 'short' });

  const side = place && fit(place, Math.min(windowHeight, keyboardTop));

  return (
    <View className="absolute inset-0" pointerEvents="box-none" ref={layerRef}>
      {place && side ? (
        <View
          // Without items, an `Empty` or a `Status`, there is no popup to show.
          pointerEvents={isFilled ? 'auto' : 'none'}
          style={{
            left: place.left,
            maxHeight: side.maxHeight,
            opacity: isFilled ? 1 : 0,
            position: 'absolute',
            width: place.width,
            ...(side.above ? { bottom: place.bottom + OFFSET } : { top: place.top + OFFSET }),
          }}
          // On the web, a press would take the focus from the anchor. Not in React Native's types.
          {...(Platform.OS === 'web' && {
            onMouseDown: (event: { preventDefault: () => void }) => event.preventDefault(),
          })}
        >
          <DialogPopup progress={progress} side={side.above ? 'top' : 'bottom'} {...props}>
            <View
              className="shrink"
              onLayout={(event) => setFilled(event.nativeEvent.layout.height > 0)}
            >
              {children}
            </View>
          </DialogPopup>
        </View>
      ) : null}
    </View>
  );
}

/** The side the popup opens on, and its height there, above `screenEnd`: the window's or the keyboard's edge. */
function fit(place: Place, screenEnd: number) {
  // The web build only serves Storybook, whose page is taller than the window: always below.
  if (Platform.OS === 'web') return { above: false, maxHeight: MAX_HEIGHT };

  // Inside the layer, for a sheet: its window starts at its own top, not the screen's.
  const roomAbove = place.height - place.bottom - OFFSET - INSET;
  const roomBelow =
    Math.min(place.height - place.top, screenEnd - place.screenBottom) - OFFSET - INSET;
  const isAbove = roomBelow < MIN_HEIGHT && roomAbove > roomBelow;

  return {
    above: isAbove,
    maxHeight: Math.min(MAX_HEIGHT, Math.max(0, isAbove ? roomAbove : roomBelow)),
  };
}

function isSamePlace(a: Place, b: Place) {
  return (Object.keys(a) as (keyof Place)[]).every((key) => a[key] === b[key]);
}

/** Where the keyboard starts in the window, as soon as it begins to open. */
function useKeyboardTop() {
  const [top, setTop] = useState(() =>
    Keyboard.isVisible() ? (Keyboard.metrics()?.screenY ?? Infinity) : Infinity,
  );

  useEffect(() => {
    // Android only tells once the keyboard is up.
    const shown = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (event) => setTop(event.endCoordinates.screenY),
    );
    const hidden = Keyboard.addListener('keyboardDidHide', () => setTop(Infinity));

    return () => {
      shown.remove();
      hidden.remove();
    };
  }, []);

  return top;
}

/** Where the anchor is in the layer, measured on every frame. */
function usePlace(
  anchorRef: RefObject<null | ViewInstance>,
  layerRef: RefObject<null | ViewInstance>,
) {
  const [place, setPlace] = useState<null | Place>(null);

  useEffect(() => {
    let frame = 0;
    let isStopped = false;

    function follow() {
      layerRef.current?.measureInWindow((layerX, layerY, _width, layerHeight) => {
        anchorRef.current?.measureInWindow((x, y, width, height) => {
          if (isStopped) return;
          const next: Place = {
            bottom: layerY + layerHeight - y,
            height: layerHeight,
            left: x - layerX,
            screenBottom: y + height,
            top: y + height - layerY,
            width,
          };
          setPlace((current) => (current && isSamePlace(current, next) ? current : next));
        });
      });
      frame = requestAnimationFrame(follow);
    }

    follow();
    return () => {
      isStopped = true;
      cancelAnimationFrame(frame);
    };
  }, [anchorRef, layerRef]);

  return place;
}
