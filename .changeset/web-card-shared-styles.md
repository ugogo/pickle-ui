---
'@pickle-ui/react': minor
---

`Card` takes the styles both packages share from `@pickle-ui/core`, and looks the same as on React Native.

- **Breaking:** `Card` spaces its parts with `gap-4` and `py-6`, not with a padding on each part. The gap between a header and a footer without content goes from 54px to 16px. Beside a `border-b` on `Card.Header` or a `border-t` on `Card.Footer`, add the padding yourself: `border-b pb-4`, `border-t pt-4`.
- **Breaking:** the `--card-inner`, `--card-top` and `--card-bottom` variables are gone.
- **Breaking:** `Card.Action` is gone, and `Card.Header` is a plain column. To put a button beside the title, make the header a row:

  ```tsx
  <Card.Header className="flex-row items-start">
    <YStack className="min-w-0 flex-1" gap={1.5}>
      <Card.Title>Team plan</Card.Title>
      <Card.Description>Billed monthly</Card.Description>
    </YStack>
    <Button size="sm">Edit</Button>
  </Card.Header>
  ```

- `Card.Title` takes the line height of `Text`'s `h3`, 28px instead of 20px, and always the `card-foreground` color.
- `Card` can shrink below the width of its content in a grid or a row (`min-w-0`).
- `Card` no longer draws the 1px highlight inside its border.
