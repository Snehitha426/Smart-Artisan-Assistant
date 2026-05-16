// src/pages/NotFound.jsx — 404 page
import { Container, Title, Text, Button, Stack, Center, ThemeIcon } from '@mantine/core';
import { IconError404, IconArrowLeft } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <Center style={{ minHeight: '100vh' }}>
      <Container size="sm">
        <Stack align="center" gap="lg">
          <ThemeIcon size={100} radius="xl" variant="light" color="indigo">
            <IconError404 size={50} />
          </ThemeIcon>
          <Title order={1} ta="center" fz={48} fw={900} c="indigo">404</Title>
          <Title order={3} ta="center">Page Not Found</Title>
          <Text c="dimmed" ta="center" maw={400}>
            The page you are looking for doesn't exist or has been moved.
          </Text>
          <Button leftSection={<IconArrowLeft size={18} />} onClick={() => navigate('/dashboard')} size="lg" radius="xl">
            Back to Dashboard
          </Button>
        </Stack>
      </Container>
    </Center>
  );
}
