import * as React from 'react';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../../lib/cn';
import { InRowContext } from './InRowContext';
import { labelText } from './labelText';

const IconLookContext = React.createContext('size-4');
const LabelLookContext = React.createContext('text-foreground');

export type IconProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
  /** An icon component, such as Tabler's or Lucide's: it gets a `color` and a `size`. */
  icon: React.ComponentType<{ color?: string; size?: number }>;
};

/** Takes its look from the `IconLook` around it: React Native has no `currentColor` to inherit. */
export function Icon({ className, icon: IconComponent, ...props }: IconProps) {
  const look = React.use(IconLookContext);
  const label = React.use(LabelLookContext);
  const { color, width } = useResolveClassNames(cn(label, look, className));
  // A number on native, `16px` in a browser.
  const size = Number.parseFloat(String(width)) || 16;

  return (
    <View aria-hidden className={cn(look, className)} {...props}>
      <IconComponent color={typeof color === 'string' ? color : undefined} size={size} />
    </View>
  );
}

/** Wraps text in the label, and gives the icons beside it their look. */
export function IconLook({
  children,
  icon,
  label,
  numberOfLines,
}: {
  children: React.ReactNode;
  icon: string;
  label: string;
  numberOfLines?: number;
}) {
  return (
    <IconLookContext value={icon}>
      <LabelLookContext value={label}>
        <InRowContext value>{labelText(children, label, numberOfLines)}</InRowContext>
      </LabelLookContext>
    </IconLookContext>
  );
}
