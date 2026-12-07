---
'@pickle-ui/react-native': minor
---

`Form` takes a form whose resolver output differs from its typed values, as React Hook Form does: `FormProps<FormValues, Output>` types `form` as `UseFormReturn<FormValues, unknown, Output>` and `onSubmit` as `SubmitHandler<Output>`. `Output` defaults to `FormValues`.
