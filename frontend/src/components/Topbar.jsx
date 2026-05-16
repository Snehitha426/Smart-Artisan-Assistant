// src/components/Topbar.jsx — Header bar with user menu
import { Group, Burger, Text, Avatar, Menu, ActionIcon, Badge } from '@mantine/core';
import { IconBell, IconLogout, IconUser, IconSettings } from '@tabler/icons-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Topbar({ opened, toggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Group h="100%" px="md" justify="space-between">
      <Group>
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        <Text size="lg" fw={600} c="indigo.7" visibleFrom="sm">
          Smart Artisan Assistant
        </Text>
      </Group>

      <Group gap="sm">
        {/* Notifications */}
        <ActionIcon variant="subtle" color="gray" size="lg" radius="md">
          <IconBell size={20} stroke={1.5} />
        </ActionIcon>

        {/* User Menu */}
        <Menu shadow="md" width={200} position="bottom-end">
          <Menu.Target>
            <Group gap="xs" style={{ cursor: 'pointer' }}>
              <Avatar
                src={user?.avatar}
                alt={user?.name}
                radius="xl"
                size="md"
                color="indigo"
              >
                {user?.name?.charAt(0)?.toUpperCase()}
              </Avatar>
              <div style={{ lineHeight: 1 }}>
                <Text size="sm" fw={500} visibleFrom="sm">{user?.name}</Text>
                <Text size="xs" c="dimmed" visibleFrom="sm">{user?.role}</Text>
              </div>
            </Group>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Label>Account</Menu.Label>
            <Menu.Item
              leftSection={<IconUser size={16} />}
              onClick={() => navigate('/profile')}
            >
              Profile
            </Menu.Item>
            <Menu.Item
              leftSection={<IconSettings size={16} />}
              onClick={() => navigate('/settings')}
            >
              Settings
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item
              color="red"
              leftSection={<IconLogout size={16} />}
              onClick={logout}
            >
              Logout
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </Group>
  );
}
