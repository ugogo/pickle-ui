---
'@pickle-ui/react-native': minor
---

`Card` takes the styles both packages share from `@pickle-ui/core`.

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

- `Card.Content` fills a card taller than its parts, so the footers of cards in one row line up.
- A shadow class on `Card`, such as `shadow-md`, draws at its full strength.
