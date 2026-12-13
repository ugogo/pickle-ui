---
'@pickle-ui/react': patch
---

**Breaking:** `Autocomplete` replaces `Combobox`, and `Form.Autocomplete` replaces `Form.Combobox`. It is a text input with suggestions, and its value is the text, listed or not:

```tsx
<Autocomplete items={['Apple', 'Banana']} onValueChange={(text) => setFruit(text)}>
  <Autocomplete.Input aria-label="Fruit" />
  <Autocomplete.Content>
    <Autocomplete.List>
      {(fruit) => (
        <Autocomplete.Item key={fruit} value={fruit}>
          {fruit}
        </Autocomplete.Item>
      )}
    </Autocomplete.List>
  </Autocomplete.Content>
</Autocomplete>
```

- `onCreate` and `createLabel` have no replacement: any text is a value.
- `multiple`, `Chips`, `Chip`, `ChipsInput`, `Value`, `Trigger` and `Clear` are gone. `Autocomplete.Input` keeps `showClear`, with a `clearLabel`.
- The first suggestion is highlighted as the user types, so Enter picks it. Set `autoHighlight={false}` to let Enter keep the typed text.
- To pick one item from a fixed list, use `Select`. To pick several, use a group of `Checkbox`.
