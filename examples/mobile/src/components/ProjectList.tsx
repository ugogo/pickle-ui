import { Badge, BottomSheet, Card, cn, Text, XStack } from '@pickle-ui/react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { type Project, STATUS_LABELS, STATUS_VARIANTS } from '../projects';

type ProjectListProps = {
  onShip: (id: string) => void;
  projects: Project[];
};

export function ProjectList({ onShip, projects }: ProjectListProps) {
  const [open, setOpen] = useState(false);
  // Kept after closing, so the sheet keeps its content while it slides away.
  const [selectedId, setSelectedId] = useState<null | string>(null);
  const selected = projects.find((project) => project.id === selectedId);

  return (
    <Card>
      <Card.Header>
        <Card.Title>Projects</Card.Title>
        <Card.Description>
          {projects.length} in the pipeline. Tap one for its details.
        </Card.Description>
      </Card.Header>
      <Card.Content className="gap-0">
        {projects.map((project, index) => (
          <Pressable
            accessibilityHint="Shows the project's details"
            accessibilityRole="button"
            className={cn(
              'flex-row items-center justify-between py-3 active:opacity-60',
              index > 0 && 'border-border border-t',
            )}
            key={project.id}
            onPress={() => {
              setSelectedId(project.id);
              setOpen(true);
            }}
          >
            <View className="gap-0.5">
              <Text className="font-medium">{project.name}</Text>
              <Text tone="muted" variant="small">
                {project.owner}
              </Text>
            </View>
            <Badge variant={STATUS_VARIANTS[project.status]}>{STATUS_LABELS[project.status]}</Badge>
          </Pressable>
        ))}
      </Card.Content>

      {/* A controlled BottomSheet: the rows open it, so it needs no BottomSheet.Trigger. */}
      <BottomSheet onOpenChange={setOpen} open={open}>
        <BottomSheet.Content>
          {selected ? (
            <>
              <BottomSheet.Header>
                <BottomSheet.Title>{selected.name}</BottomSheet.Title>
                <BottomSheet.Description>Owned by {selected.owner}</BottomSheet.Description>
              </BottomSheet.Header>
              <BottomSheet.Panel>
                <XStack align="center" justify="between">
                  <Text tone="muted">Status</Text>
                  <Badge variant={STATUS_VARIANTS[selected.status]}>
                    {STATUS_LABELS[selected.status]}
                  </Badge>
                </XStack>
              </BottomSheet.Panel>
              <BottomSheet.Footer>
                <BottomSheet.Close variant="outline">Done</BottomSheet.Close>
                <BottomSheet.Close
                  disabled={selected.status === 'success'}
                  onPress={() => onShip(selected.id)}
                >
                  Mark as shipped
                </BottomSheet.Close>
              </BottomSheet.Footer>
            </>
          ) : null}
        </BottomSheet.Content>
      </BottomSheet>
    </Card>
  );
}
