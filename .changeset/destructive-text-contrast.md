---
'@pickle-ui/core': patch
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Destructive text (`Text`'s `tone="destructive"`, form errors, destructive menu items) uses `--destructive-subtle-foreground`, which reaches 4.5:1. `--destructive` stays for fills, icons and borders.
