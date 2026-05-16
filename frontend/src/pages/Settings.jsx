// src/pages/Settings.jsx — Application settings
import { Stack, Title, Text, Paper, Switch, Divider, Group } from '@mantine/core';
import { IconPalette, IconBell, IconLanguage } from '@tabler/icons-react';

export default function Settings() {
  return (
    <Stack gap="lg" maw={600}>
      <div><Title order={2}>Settings</Title><Text c="dimmed" size="sm">Customize your experience</Text></div>

      <Paper p="xl" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
        <Text fw={600} mb="md">Appearance</Text>
        <Group justify="space-between" mb="md">
          <Group gap="sm"><IconPalette size={20} /><div>
            <Text size="sm" fw={500}>Dark Mode</Text>
            <Text size="xs" c="dimmed">Switch to dark theme</Text>
          </div></Group>
          <Switch defaultChecked={false} />
        </Group>

        <Divider my="md" />

        <Text fw={600} mb="md">Notifications</Text>
        <Stack gap="md">
          <Group justify="space-between">
            <Group gap="sm"><IconBell size={20} /><div>
              <Text size="sm" fw={500}>Low Stock Alerts</Text>
              <Text size="xs" c="dimmed">Get notified when materials are low</Text>
            </div></Group>
            <Switch defaultChecked />
          </Group>
          <Group justify="space-between">
            <Group gap="sm"><IconBell size={20} /><div>
              <Text size="sm" fw={500}>Payment Reminders</Text>
              <Text size="xs" c="dimmed">Reminders for pending payments</Text>
            </div></Group>
            <Switch defaultChecked />
          </Group>
        </Stack>

        <Divider my="md" />

        <Text fw={600} mb="md">Language</Text>
        <Group justify="space-between">
          <Group gap="sm"><IconLanguage size={20} /><div>
            <Text size="sm" fw={500}>Regional Language</Text>
            <Text size="xs" c="dimmed">Coming soon</Text>
          </div></Group>
          <Switch disabled />
        </Group>
      </Paper>
    </Stack>
  );
}
