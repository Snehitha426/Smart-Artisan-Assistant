// src/layouts/AuthLayout.jsx — Centered auth layout for login/register
import { Outlet } from 'react-router-dom';
import { Container, Center, Stack, Title, Text } from '@mantine/core';
import { IconHammer } from '@tabler/icons-react';

export default function AuthLayout() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #312e81 0%, #4f46e5 40%, #059669 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <Container size={440} w="100%" px="md">
        <Center mb="xl">
          <Stack align="center" gap={4}>
            <div style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'rgba(255,255,255,0.15)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <IconHammer size={32} color="white" />
            </div>
            <Title order={2} c="white" mt="xs">Smart Artisan</Title>
            <Text size="sm" c="rgba(255,255,255,0.7)">Empowering artisans with AI</Text>
          </Stack>
        </Center>
        <Outlet />
      </Container>
    </div>
  );
}
