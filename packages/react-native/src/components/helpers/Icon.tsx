import {
  type ComponentProps,
  type ComponentType,
  createContext,
  type ReactNode,
  use,
  useMemo,
} from 'react';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../../lib/cn';
import { labelText } from './labelText';

type IconLookValue = {
  /** The icon's size, opacity and margins, and its color when it isn't the label's. */
  icon: string;
  /** The label's classes, for the color the icon takes from them. */
  label: string;
};

const IconLookContext = createContext<IconLookValue>({ icon: 'size-4', label: 'text-foreground' });

export type IconProps = Omit<ComponentProps<typeof View>, 'children'> & {
  /** An icon component, such as Tabler's or Lucide's: it gets a `color` and a `size`. */
  icon: ComponentType<{ color?: string; size?: number }>;
};

/** Takes its look from the `IconLook` around it: React Native has no `currentColor` to inherit. */
export function Icon({ className, icon: IconComponent, ...props }: IconProps) {
  const look = use(IconLookContext);
  const { color, width } = useResolveClassNames(cn(look.label, look.icon, className));
  // A number on native, `16px` in a browser.
  const size = Number.parseFloat(String(width)) || 16;

  return (
    <View aria-hidden className={cn(look.icon, className)} {...props}>
      <IconComponent color={typeof color === 'string' ? color : undefined} size={size} />
    </View>
  );
}

/** Wraps text in the label, and gives the icons beside it their look. */
export function IconLook({ children, icon, label }: IconLookValue & { children: ReactNode }) {
  const look = useMemo(() => ({ icon, label }), [icon, label]);

  return <IconLookContext value={look}>{labelText(children, label)}</IconLookContext>;
}
