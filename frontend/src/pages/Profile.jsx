// src/pages/Profile.jsx — User profile page
import { useState } from 'react';
import { Stack, Title, Text, Paper, TextInput, Button, Avatar, Group, Divider } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconUser } from '@tabler/icons-react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    try {
      const { data } = await authService.updateProfile({ name, email });
      updateUser(data);
      notifications.show({ title: 'Updated', message: 'Profile updated successfully', color: 'teal' });
    } catch (err) {
      notifications.show({ title: 'Error', message: err.response?.data?.message || 'Failed to update', color: 'red' });
    } finally { setLoading(false); }
  };

  return (
    <Stack gap="lg" maw={600}>
      <div><Title order={2}>Profile</Title><Text c="dimmed" size="sm">Manage your account</Text></div>

      <Paper p="xl" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
        <Group mb="xl">
          <Avatar src={user?.avatar} size={80} radius="xl" color="indigo">
            {user?.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <div>
            <Text size="lg" fw={600}>{user?.name}</Text>
            <Text size="sm" c="dimmed">{user?.email}</Text>
            <Text size="xs" c="dimmed" tt="capitalize">Role: {user?.role}</Text>
          </div>
        </Group>

        <Divider mb="lg" />

        <Stack gap="md">
          <TextInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
          <TextInput label="Email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
          <Button onClick={handleSave} loading={loading} mt="sm">Save Changes</Button>
        </Stack>
      </Paper>
    </Stack>
  );
}
