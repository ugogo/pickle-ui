import type { Meta, StoryObj } from '@storybook/react-vite';

import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod/v4';

import { Story } from './_internal/Story';
import { BottomSheet } from './BottomSheet';
import { Button } from './Button';
import { Form } from './form/Form';
import { Input } from './form/Input';
import { Text } from './Text';

const meta = {
  component: BottomSheet,
  parameters: {
    layout: 'fullscreen',
  },
  title: 'components/BottomSheet',
} satisfies Meta<typeof BottomSheet>;

export default meta;
type ExampleContent = 'close-button' | 'form' | 'list' | 'snap-points';

type StoryDefinition = StoryObj<typeof meta>;

const EXAMPLES: { key: ExampleContent; label: string }[] = [
  { key: 'form', label: 'Form' },
  { key: 'list', label: 'Long content' },
  { key: 'close-button', label: 'With close button' },
  { key: 'snap-points', label: 'Snap points' },
];

// Opens at half the screen; a drag up takes it to full height, a drag down closes it.
const SNAP_POINTS = [0.5, 1];

const profileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  username: z.string().trim().min(2, 'Use at least 2 characters.'),
});

const ACTIVITY = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  label: `Deployment #${240 - index}`,
}));

function BottomSheetExample({ content, trigger }: { content: ExampleContent; trigger: string }) {
  const [open, setOpen] = React.useState(false);

  return (
    <BottomSheet
      onOpenChange={setOpen}
      open={open}
      snapPoints={content === 'snap-points' ? SNAP_POINTS : undefined}
    >
      <BottomSheet.Trigger render={<Button variant="outline" />}>{trigger}</BottomSheet.Trigger>
      <BottomSheet.Content showCloseButton={content === 'close-button'}>
        {content === 'form' ? <ProfileForm onSaved={() => setOpen(false)} /> : null}
        {content === 'list' || content === 'snap-points' ? (
          <>
            <BottomSheet.Header>
              <BottomSheet.Title>Activity</BottomSheet.Title>
              <BottomSheet.Description>
                {content === 'snap-points'
                  ? 'Drag up to see all 24 deployments.'
                  : 'The last 24 deployments.'}
              </BottomSheet.Description>
            </BottomSheet.Header>
            <BottomSheet.Panel className="grid content-start gap-2">
              {ACTIVITY.map(({ id, label }) => (
                <div className="rounded-lg border px-3 py-2" key={id}>
                  <Text variant="body">{label}</Text>
                </div>
              ))}
            </BottomSheet.Panel>
            {/* At half height a footer would sit below the screen's edge. */}
            {content === 'list' ? (
              <BottomSheet.Footer>
                <BottomSheet.Close render={<Button variant="outline" />}>Close</BottomSheet.Close>
              </BottomSheet.Footer>
            ) : null}
          </>
        ) : null}
        {content === 'close-button' ? (
          <>
            <BottomSheet.Header>
              <BottomSheet.Title>Share link</BottomSheet.Title>
              <BottomSheet.Description>
                Anyone with the link can view this project. Swipe down to close.
              </BottomSheet.Description>
            </BottomSheet.Header>
            <BottomSheet.Panel>
              <Input readOnly value="https://pickle-ui.dev/p/8f2a" />
            </BottomSheet.Panel>
          </>
        ) : null}
      </BottomSheet.Content>
    </BottomSheet>
  );
}

/**
 * A `Form` around the header, panel and footer, so `Form.Button` in the footer
 * submits it. `contents` (and no `space-y`) keeps the three parts laid out
 * by the sheet.
 */
function ProfileForm({ onSaved }: { onSaved: () => void }) {
  const form = useForm<z.infer<typeof profileSchema>>({
    defaultValues: { name: 'Ada Lovelace', username: 'ada' },
    resolver: zodResolver(profileSchema),
  });

  return (
    <Form className="contents space-y-0" form={form} onSubmit={onSaved}>
      <BottomSheet.Header>
        <BottomSheet.Title>Edit profile</BottomSheet.Title>
        <BottomSheet.Description>
          Make changes to your profile, then save when you are done.
        </BottomSheet.Description>
      </BottomSheet.Header>
      <BottomSheet.Panel className="space-y-6">
        <Form.Field label="Name" name="name">
          <Form.Input autoComplete="name" />
        </Form.Field>
        <Form.Field description="Shown on your public profile." label="Username" name="username">
          <Form.Input autoComplete="username" />
        </Form.Field>
      </BottomSheet.Panel>
      <BottomSheet.Footer>
        <BottomSheet.Close render={<Button variant="outline" />}>Cancel</BottomSheet.Close>
        <Form.Button type="submit">Save changes</Form.Button>
      </BottomSheet.Footer>
    </Form>
  );
}

export const All: StoryDefinition = {
  render: () => (
    <Story.Layout title="BottomSheet">
      <Story.Section title="Content">
        <div className="flex flex-wrap gap-3">
          {EXAMPLES.map(({ key, label }) => (
            <BottomSheetExample content={key} key={key} trigger={label} />
          ))}
        </div>
      </Story.Section>
    </Story.Layout>
  ),
};
