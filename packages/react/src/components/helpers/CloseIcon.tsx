'use client';

import { IconX } from '@tabler/icons-react';

import { Button } from '../Button';

/** A client component, so `Dialog` and `Drawer` can draw it from a Server Component. */
export function CloseIcon() {
  return <Button.Icon icon={IconX} />;
}
