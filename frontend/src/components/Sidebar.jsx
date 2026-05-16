// src/components/Sidebar.jsx — Navigation sidebar
import { useLocation, useNavigate } from 'react-router-dom';
import { Stack, NavLink, ScrollArea, Divider, Text, ThemeIcon, Box } from '@mantine/core';
import {
  IconDashboard,
  IconPackage,
  IconBoxMultiple,
  IconCash,
  IconChartBar,
  IconRobot,
  IconUser,
  IconSettings,
  IconHammer,
} from '@tabler/icons-react';

const navItems = [
  { label: 'Dashboard', icon: IconDashboard, path: '/dashboard', color: 'indigo' },
  { label: 'Production', icon: IconPackage, path: '/production', color: 'violet' },
  { label: 'Materials', icon: IconBoxMultiple, path: '/materials', color: 'teal' },
  { label: 'Payments', icon: IconCash, path: '/payments', color: 'emerald' },
  { label: 'Reports', icon: IconChartBar, path: '/reports', color: 'blue' },
  { label: 'AI Assistant', icon: IconRobot, path: '/ai-assistant', color: 'grape' },
];

const bottomItems = [
  { label: 'Profile', icon: IconUser, path: '/profile', color: 'gray' },
  { label: 'Settings', icon: IconSettings, path: '/settings', color: 'gray' },
];

export default function Sidebar({ onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    onClose?.();
  };

  return (
    <ScrollArea h="100%" type="never">
      <Box p="md">
        {/* Brand */}
        <Box
          mb="lg"
          pb="md"
          style={{ borderBottom: '1px solid var(--mantine-color-gray-2)' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ThemeIcon size={38} radius="md" variant="gradient" gradient={{ from: 'indigo', to: 'emerald.6' }}>
              <IconHammer size={22} />
            </ThemeIcon>
            <div>
              <Text size="sm" fw={700} c="indigo.7">Smart Artisan</Text>
              <Text size="xs" c="dimmed">AI Assistant</Text>
            </div>
          </div>
        </Box>

        {/* Main Navigation */}
        <Stack gap={4}>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase" mb={4} px="sm">
            Main Menu
          </Text>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              label={item.label}
              leftSection={<item.icon size={20} stroke={1.5} />}
              active={location.pathname === item.path}
              onClick={() => handleNav(item.path)}
              variant="filled"
              color="indigo"
              style={{ borderRadius: 8 }}
            />
          ))}
        </Stack>

        <Divider my="lg" />

        {/* Bottom Navigation */}
        <Stack gap={4}>
          <Text size="xs" fw={600} c="dimmed" tt="uppercase" mb={4} px="sm">
            Account
          </Text>
          {bottomItems.map((item) => (
            <NavLink
              key={item.path}
              label={item.label}
              leftSection={<item.icon size={20} stroke={1.5} />}
              active={location.pathname === item.path}
              onClick={() => handleNav(item.path)}
              variant="filled"
              color="indigo"
              style={{ borderRadius: 8 }}
            />
          ))}
        </Stack>
      </Box>
    </ScrollArea>
  );
}
