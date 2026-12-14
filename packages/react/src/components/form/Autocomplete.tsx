'use client';

import { Autocomplete as AutocompletePrimitive } from '@base-ui/react/autocomplete';
import { IconX } from '@tabler/icons-react';
import * as React from 'react';

import { tv } from '../../lib/tv';
import { cn } from '../../lib/utils';
import { popup } from '../styles/popup';
import { Input } from './Input';

const autocomplete = tv({
  slots: {
    clear: [
      'text-muted-foreground hover:text-foreground absolute inset-y-0 inset-e-1 my-auto',
      'inline-flex size-6 cursor-default items-center justify-center rounded-md',
      'pointer-coarse:after:absolute pointer-coarse:after:size-full',
      'pointer-coarse:after:min-h-11 pointer-coarse:after:min-w-11',
      'focus-visible:ring-ring/50 outline-none focus-visible:ring-2',
      'disabled:pointer-events-none',
      "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
    ],
    content: [
      popup.surface,
      'relative flex max-h-(--available-height) w-(--anchor-width) min-w-36',
      'flex-col overflow-hidden',
      // Text that matches nothing is fine here: without an Empty or a Status, show no popup.
      'not-has-[:not(:empty)]:hidden',
      // Picking changes the text, so the items: a fade-out would show the list change.
      'data-closed:hidden',
    ],
    empty: 'text-muted-foreground text-center text-sm not-empty:py-6 empty:hidden',
    group: 'scroll-my-1',
    input: '',
    inputGroup: 'relative w-full',
    list: [
      'max-h-[min(var(--available-height),23rem)] scroll-py-1 overflow-y-auto',
      'overscroll-contain p-1',
      'data-empty:hidden',
    ],
    positioner: 'z-50',
    status: 'text-muted-foreground px-3 py-2 text-sm empty:hidden',
  },
  variants: {
    showClear: {
      true: { input: 'pe-8' },
    },
  },
});

const styles = autocomplete();

type AutocompleteCollectionProps = React.ComponentProps<typeof AutocompletePrimitive.Collection>;
type AutocompleteContentProps = Pick<
  React.ComponentProps<typeof AutocompletePrimitive.Positioner>,
  'align' | 'alignOffset' | 'side' | 'sideOffset'
> &
  React.ComponentProps<typeof AutocompletePrimitive.Popup> & {
    /** Props for Base UI's `Autocomplete.Portal`, such as `container`. */
    portalProps?: AutocompletePrimitive.Portal.Props;
  };
type AutocompleteEmptyProps = React.ComponentProps<typeof AutocompletePrimitive.Empty>;
type AutocompleteGroupLabelProps = React.ComponentProps<typeof AutocompletePrimitive.GroupLabel>;
type AutocompleteGroupProps = React.ComponentProps<typeof AutocompletePrimitive.Group>;
type AutocompleteInputProps = Omit<
  React.ComponentProps<typeof AutocompletePrimitive.Input>,
  'size'
> & {
  clearLabel?: string;
  showClear?: boolean;
  size?: 'lg' | 'md';
};
type AutocompleteItemProps = React.ComponentProps<typeof AutocompletePrimitive.Item>;
type AutocompleteListProps = React.ComponentProps<typeof AutocompletePrimitive.List>;
type AutocompleteProps<Item> = AutocompletePrimitive.Root.Props<Item> & {
  /**
   * Highlights the first suggestion as the user types, so Enter picks it.
   * `'always'` highlights it before any typing too.
   * @default true, or false with `mode="both"` and `mode="inline"`
   */
  autoHighlight?: 'always' | boolean;
  /**
   * Opens the suggestions when the user clicks the input or tabs to it.
   * @default true
   */
  openOnInputClick?: boolean;
};
type AutocompleteSeparatorProps = React.ComponentProps<typeof AutocompletePrimitive.Separator>;
type AutocompleteStatusProps = React.ComponentProps<typeof AutocompletePrimitive.Status>;

function AutocompleteCollection(props: AutocompleteCollectionProps) {
  return <AutocompletePrimitive.Collection {...props} />;
}

function AutocompleteContent({
  align = 'start',
  alignOffset,
  className,
  portalProps,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: AutocompleteContentProps) {
  return (
    <AutocompletePrimitive.Portal {...portalProps}>
      <AutocompletePrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className={styles.positioner()}
        side={side}
        sideOffset={sideOffset}
      >
        <AutocompletePrimitive.Popup
          className={cn(styles.content(), className)}
          data-slot="autocomplete-content"
          {...props}
        />
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  );
}

function AutocompleteEmpty({ className, ...props }: AutocompleteEmptyProps) {
  return (
    <AutocompletePrimitive.Empty
      className={cn(styles.empty(), className)}
      data-slot="autocomplete-empty"
      {...props}
    />
  );
}

function AutocompleteGroup({ className, ...props }: AutocompleteGroupProps) {
  return (
    <AutocompletePrimitive.Group
      className={cn(styles.group(), className)}
      data-slot="autocomplete-group"
      {...props}
    />
  );
}

function AutocompleteGroupLabel({ className, ...props }: AutocompleteGroupLabelProps) {
  return (
    <AutocompletePrimitive.GroupLabel
      className={cn(popup.groupLabel, className)}
      data-slot="autocomplete-group-label"
      {...props}
    />
  );
}

function AutocompleteInput({
  className,
  clearLabel = 'Clear',
  disabled,
  onKeyUp,
  showClear = false,
  size = 'md',
  ...props
}: AutocompleteInputProps) {
  return (
    <AutocompletePrimitive.InputGroup
      className={cn(styles.inputGroup(), className)}
      data-slot="autocomplete-input-group"
    >
      <AutocompletePrimitive.Input
        data-slot="autocomplete-input"
        disabled={disabled}
        onKeyUp={(event) => {
          onKeyUp?.(event);

          // Base UI only opens on a press, so tabbing in sends one: the key that moves the focus
          // here comes up here. Focus set by code, as on a failed submit, opens nothing.
          if (event.key === 'Tab') {
            event.currentTarget.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
          }
        }}
        render={<Input className={styles.input({ showClear })} nativeInput size={size} />}
        {...props}
      />
      {showClear ? (
        <AutocompletePrimitive.Clear
          aria-label={clearLabel}
          className={styles.clear()}
          data-slot="autocomplete-clear"
          disabled={disabled}
        >
          <IconX />
        </AutocompletePrimitive.Clear>
      ) : null}
    </AutocompletePrimitive.InputGroup>
  );
}

function AutocompleteItem({ className, ...props }: AutocompleteItemProps) {
  return (
    <AutocompletePrimitive.Item
      className={cn(popup.item, className)}
      data-slot="autocomplete-item"
      {...props}
    />
  );
}

function AutocompleteList({ className, ...props }: AutocompleteListProps) {
  return (
    <AutocompletePrimitive.List
      className={cn(styles.list(), className)}
      data-slot="autocomplete-list"
      {...props}
    />
  );
}

function AutocompleteRoot<Item>({
  mode = 'list',
  // Unlike coss, Enter picks the first match. The inline modes write it over the typed text.
  autoHighlight = mode === 'list' || mode === 'none',
  items,
  // Unlike coss, a click or Tab shows the suggestions, so they are found without typing.
  openOnInputClick = true,
  ...props
}: AutocompleteProps<Item>) {
  return (
    <AutocompletePrimitive.Root
      {...props}
      autoHighlight={autoHighlight}
      // Base UI's overloads take a flat list or a grouped one, not their union.
      items={items as readonly Item[]}
      mode={mode}
      openOnInputClick={openOnInputClick}
    />
  );
}

function AutocompleteSeparator({ className, ...props }: AutocompleteSeparatorProps) {
  return (
    <AutocompletePrimitive.Separator
      className={cn(popup.separator, className)}
      data-slot="autocomplete-separator"
      {...props}
    />
  );
}

function AutocompleteStatus({ className, ...props }: AutocompleteStatusProps) {
  return (
    <AutocompletePrimitive.Status
      className={cn(styles.status(), className)}
      data-slot="autocomplete-status"
      {...props}
    />
  );
}

/** A text input that suggests items as the user types. Its value is the text, listed or not. */
const Autocomplete = Object.assign(AutocompleteRoot, {
  Collection: AutocompleteCollection,
  Content: AutocompleteContent,
  Empty: AutocompleteEmpty,
  Group: AutocompleteGroup,
  GroupLabel: AutocompleteGroupLabel,
  Input: AutocompleteInput,
  Item: AutocompleteItem,
  List: AutocompleteList,
  Separator: AutocompleteSeparator,
  Status: AutocompleteStatus,
});

export { Autocomplete };
export type {
  AutocompleteCollectionProps,
  AutocompleteContentProps,
  AutocompleteEmptyProps,
  AutocompleteGroupLabelProps,
  AutocompleteGroupProps,
  AutocompleteInputProps,
  AutocompleteItemProps,
  AutocompleteListProps,
  AutocompleteProps,
  AutocompleteSeparatorProps,
  AutocompleteStatusProps,
};
