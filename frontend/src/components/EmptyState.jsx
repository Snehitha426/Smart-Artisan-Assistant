// src/components/EmptyState.jsx — Empty data placeholder
import { Stack, Text, ThemeIcon } from '@mantine/core';
import { IconPackage } from '@tabler/icons-react';

export default function EmptyState({ title = 'No data yet', message = 'Start adding entries to see them here.', icon: Icon = IconPackage }) {
  return (
    <Stack align="center" py={60} gap="md">
      <ThemeIcon size={80} radius="xl" variant="light" color="gray">
        <Icon size={40} stroke={1} />
      </ThemeIcon>
      <Text size="lg" fw={600} c="dimmed">{title}</Text>
      <Text size="sm" c="dimmed" maw={300} ta="center">{message}</Text>
    </Stack>
  );
}
