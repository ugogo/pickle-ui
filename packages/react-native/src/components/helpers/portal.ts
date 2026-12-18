import { createContext } from 'react';

/**
 * The `PortalHost` an overlay renders in when its `portalProps` name none. `BottomSheet.Content`
 * sets its own: the app's host draws under the sheet's native window.
 */
export const PortalHostNameContext = createContext<string | undefined>(undefined);
