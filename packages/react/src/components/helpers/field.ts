import * as React from 'react';

/** True inside a `Form.Field` or `Form.GroupField`, where Base UI's `Field.Item` can render. */
const InsideFieldContext = React.createContext(false);

export { InsideFieldContext };
