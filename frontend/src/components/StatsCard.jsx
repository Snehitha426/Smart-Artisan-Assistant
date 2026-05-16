// src/components/StatsCard.jsx — Reusable dashboard statistics card
import { Paper, Group, Text, ThemeIcon, Badge } from '@mantine/core';

export default function StatsCard({ title, value, icon: Icon, color = 'indigo', subtitle, trend }) {
  return (
    <Paper p="lg" shadow="sm" className="hover-lift" withBorder style={{ borderColor: 'transparent' }}>
      <Group justify="space-between" mb="xs">
        <Text size="xs" fw={600} c="dimmed" tt="uppercase">
          {title}
        </Text>
        <ThemeIcon size={42} radius="md" variant="light" color={color}>
          <Icon size={24} stroke={1.5} />
        </ThemeIcon>
      </Group>

      <Text size="xl" fw={800} mt="sm">
        {value}
      </Text>

      {(subtitle || trend) && (
        <Group mt="xs" gap="xs">
          {trend && (
            <Badge
              size="sm"
              variant="light"
              color={trend > 0 ? 'teal' : trend < 0 ? 'red' : 'gray'}
            >
              {trend > 0 ? '+' : ''}{trend}%
            </Badge>
          )}
          {subtitle && (
            <Text size="xs" c="dimmed">{subtitle}</Text>
          )}
        </Group>
      )}
    </Paper>
  );
}
