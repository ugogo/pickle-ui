---
'@pickle-ui/react': minor
---

**Breaking:** every inner part is styled through `classNames`. On `ScrollArea`, `contentClassName` and `viewportClassName` become `classNames={{ content, viewport }}`. On `Table`, `containerClassName` becomes `classNames={{ container }}`.
