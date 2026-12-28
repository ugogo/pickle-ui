import { type RefObject, useEffect, useRef, useState } from 'react';
import {
  I18nManager,
  Platform,
  type ScrollView,
  type ScrollViewProps,
  type ViewInstance,
} from 'react-native';

import { prefersReducedMotion } from './motion';

/** The width of a fade, which a revealed tab clears: the web's `scroll-px-6`. */
const FADE = 24;

export type TabStrip = {
  contentWidth: number;
  list: RefObject<null | ViewInstance>;
  /** As React Native reports it: see `fromStart`. */
  offset: number;
  scroll: RefObject<null | React.ComponentRef<typeof ScrollView>>;
  /** The selected tab. */
  tab: null | ViewInstance;
  /** The selected tab's, when it was last revealed. */
  tabWidth?: number;
  width: number;
};

type StripEvents = Pick<ScrollViewProps, 'onContentSizeChange' | 'onLayout' | 'onScroll'>;

/** Makes `tab` the one the strip keeps in view, until the returned cleanup runs. */
export function selectTab(strip: TabStrip, tab: null | ViewInstance) {
  strip.tab = tab;
  revealTab(strip);

  return () => {
    strip.tab = null;
  };
}

/** Keeps the selected tab of a sideways strip in view, and says past which ends tabs hide. */
export function useTabStrip(events: StripEvents): Pick<TabStrip, 'list' | 'scroll'> & {
  hasHiddenEnd: boolean;
  hasHiddenStart: boolean;
  scrollProps: StripEvents;
  strip: RefObject<TabStrip>;
} {
  const list = useRef<ViewInstance>(null);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const strip = useRef<TabStrip>({
    contentWidth: 0,
    list,
    offset: 0,
    scroll,
    tab: null,
    width: 0,
  });
  const [hasHiddenStart, setHiddenStart] = useState(false);
  const [hasHiddenEnd, setHiddenEnd] = useState(false);

  // Its first answer comes late, and the first selection needs it.
  useEffect(() => void prefersReducedMotion(), []);

  function update(changes: Partial<TabStrip>) {
    const current = Object.assign(strip.current, changes);
    if (!current.contentWidth || !current.width) return;
    const max = current.contentWidth - current.width;
    const offset = fromStart(current.offset, max);
    // A pixel of slack: layouts round.
    setHiddenStart(max > 1 && offset > 1);
    setHiddenEnd(offset < max - 1);
  }

  const scrollProps: StripEvents = {
    onContentSizeChange: (width, height) => {
      events.onContentSizeChange?.(width, height);
      update({ contentWidth: width });
      // A tab of the same width was not renamed: leave a strip the user scrolled alone.
      revealTab(strip.current, true);
    },
    onLayout: (event) => {
      events.onLayout?.(event);
      const { width } = event.nativeEvent.layout;
      // A rotation can push the tab past the edge: forget its width, so it is revealed again.
      if (width !== strip.current.width) strip.current.tabWidth = undefined;
      update({ width });
      revealTab(strip.current, true);
    },
    onScroll: (event) => {
      events.onScroll?.(event);
      update({ offset: event.nativeEvent.contentOffset.x });
    },
  };

  return {
    hasHiddenEnd,
    hasHiddenStart,
    list,
    scroll,
    scrollProps,
    strip,
  };
}

/** Android counts a right-to-left offset from the left, iOS from the start. Converts either way. */
function fromStart(offset: number, max: number) {
  return Platform.OS === 'android' && I18nManager.isRTL ? max - offset : offset;
}

/** Scrolls the strip until its selected tab shows, or the start of a wider one, as on the web. */
function revealTab(strip: TabStrip, onlyResized = false) {
  // Not laid out yet: the strip reveals its tab once it is.
  if (!strip.contentWidth || !strip.width) return;

  strip.list.current?.measureInWindow((listX) => {
    strip.tab?.measureInWindow((tabX, _y, tabWidth) => {
      if (onlyResized && tabWidth === strip.tabWidth) return;
      const max = Math.max(0, strip.contentWidth - strip.width);
      const offset = fromStart(strip.offset, max);
      const left = tabX - listX;
      const right = listX + strip.width - (tabX + tabWidth);
      const start = I18nManager.isRTL ? right : left;
      const end = I18nManager.isRTL ? left : right;
      // A tab just added can end past the last known content: `onContentSizeChange` then finishes.
      const isPastContent = offset + start + tabWidth > strip.contentWidth + 1;
      strip.tabWidth = isPastContent ? undefined : tabWidth;

      const distance = Math.min(start - FADE, Math.max(0, FADE - end));
      const target = Math.min(max, Math.max(0, offset + distance));
      if (target === offset) return;

      strip.scroll.current?.scrollTo({
        animated: !onlyResized && !prefersReducedMotion(),
        x: fromStart(target, max),
      });
    });
  });
}
