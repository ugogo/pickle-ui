import { Text } from 'react-native';

import { cn } from '../../lib/cn';

/** The text next to a `Checkbox` or `RadioGroup.Item`. */
export function ToggleLabel({
  children,
  className,
  disabled,
}: {
  children: React.ReactNode;
  className?: string;
  disabled: boolean;
}) {
  return (
    <Text
      className={cn(
        'text-foreground font-sans text-sm leading-none font-medium',
        disabled && 'opacity-64',
        className,
      )}
    >
      {children}
    </Text>
  );
}
