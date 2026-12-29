import { createContext } from 'react';

/** True in a frame that fades what it holds, so a disabled button in it keeps its own opacity. */
export const FadedContext = createContext(false);
