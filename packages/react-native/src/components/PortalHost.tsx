import { PortalHost as PrimitivePortalHost } from '@rn-primitives/portal';

export type PortalHostProps = React.ComponentProps<typeof PrimitivePortalHost>;

/**
 * Where `Dialog`, `AlertDialog`, `Popover`, `Menu` and `Autocomplete` render: one at the root of the
 * app, after its screens. A `name` makes another host, for an overlay's `portalProps.hostName`.
 */
export function PortalHost(props: PortalHostProps) {
  return <PrimitivePortalHost {...props} />;
}
