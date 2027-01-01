import {
  AlertDialog,
  Badge,
  BottomSheet,
  Button,
  Card,
  cn,
  Text,
  XStack,
} from '@pickle-ui/react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { type Project, STATUS_LABELS, STATUS_VARIANTS } from '../projects';

type ProjectListProps = {
  onRemove: (id: string) => void;
  onShip: (id: string) => void;
  projects: Project[];
};

export function ProjectList({ onRemove, onShip, projects }: ProjectListProps) {
  const [isOpen, setOpen] = useState(false);
  // Kept after closing, so the sheet keeps its content while it slides away.
  const [selectedId, setSelectedId] = useState<null | string>(null);
  const selected = projects.find((project) => project.id === selectedId);
  // One dialog for every row, so it outlives the row it deletes.
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [target, setTarget] = useState<null | Project>(null);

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
          <XStack
            align="center"
            className={cn(index > 0 && 'border-border border-t')}
            gap={2}
            key={project.id}
          >
            <Pressable
              accessibilityHint="Shows the project's details"
              accessibilityRole="button"
              className="flex-1 flex-row items-center justify-between py-3 active:opacity-60"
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
              <Badge variant={STATUS_VARIANTS[project.status]}>
                {STATUS_LABELS[project.status]}
              </Badge>
            </Pressable>
            <Button
              accessibilityLabel={`Delete ${project.name}`}
              onPress={() => {
                setTarget(project);
                setDeleteOpen(true);
              }}
              size="xs"
              variant="ghost-destructive"
            >
              Delete
            </Button>
          </XStack>
        ))}
      </Card.Content>

      {/* A controlled BottomSheet: the rows open it, so it needs no BottomSheet.Trigger. */}
      <BottomSheet onOpenChange={setOpen} open={isOpen}>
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

      {/* Renders in the root layout's PortalHost, outside ScopedVariables: a brand set there
          doesn't reach it. */}
      <AlertDialog onOpenChange={setDeleteOpen} open={isDeleteOpen}>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete {target?.name}?</AlertDialog.Title>
            <AlertDialog.Description>
              This removes the project from the list.
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Close variant="outline">Cancel</AlertDialog.Close>
            <AlertDialog.Close onPress={() => target && onRemove(target.id)} variant="destructive">
              Delete
            </AlertDialog.Close>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog>
    </Card>
  );
}
