// src/pages/Landing.jsx — Public landing page with hero section
import { useNavigate } from 'react-router-dom';
import {
  Container, Title, Text, Button, Group, SimpleGrid, Paper,
  ThemeIcon, Stack, Box, Center, Badge,
} from '@mantine/core';
import {
  IconPackage, IconCash, IconChartBar, IconRobot,
  IconBoxMultiple, IconShieldCheck, IconArrowRight,
  IconHammer,
} from '@tabler/icons-react';

const features = [
  {
    icon: IconPackage,
    title: 'Production Tracking',
    description: 'Log daily production with photos, quantities, and materials used. Never lose track of your work.',
    color: 'violet',
  },
  {
    icon: IconBoxMultiple,
    title: 'Material Management',
    description: 'Track inventory levels, costs, and suppliers. Get alerts when stock is running low.',
    color: 'teal',
  },
  {
    icon: IconCash,
    title: 'Payment Tracking',
    description: 'Record customer payments, track pending amounts, and view your earnings over time.',
    color: 'emerald',
  },
  {
    icon: IconChartBar,
    title: 'Smart Reports',
    description: 'Generate weekly and monthly reports with charts and AI-powered insights.',
    color: 'blue',
  },
  {
    icon: IconRobot,
    title: 'AI Assistant',
    description: 'Get personalized advice on pricing, quality improvement, and business growth from AI.',
    color: 'grape',
  },
  {
    icon: IconShieldCheck,
    title: 'Secure & Reliable',
    description: 'Your data is safely stored in the cloud. Access it from any device, anytime.',
    color: 'indigo',
  },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', overflow: 'hidden' }}>
      {/* Hero Section */}
      <Box
        style={{
          background: 'linear-gradient(135deg, #312e81 0%, #4338ca 30%, #059669 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -100, right: -100,
          width: 400, height: 400, borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
        }} />
        <div style={{
          position: 'absolute', bottom: -150, left: -100,
          width: 500, height: 500, borderRadius: '50%',
          background: 'rgba(255,255,255,0.03)',
        }} />

        <Container size="lg" py={100} style={{ position: 'relative', zIndex: 1 }}>
          <Center>
            <Stack align="center" maw={700} gap="lg">
              <Badge size="lg" variant="light" color="white" radius="xl" style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
                ✨ AI-Powered Platform
              </Badge>

              <div style={{
                width: 72, height: 72, borderRadius: 20,
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <IconHammer size={40} color="white" />
              </div>

              <Title
                order={1}
                ta="center"
                c="white"
                fz={{ base: 32, sm: 48, md: 56 }}
                lh={1.1}
                fw={900}
              >
                Manage Your Craft{' '}
                <Text span inherit style={{
                  background: 'linear-gradient(90deg, #a5f3fc, #6ee7b7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>
                  Smarter with AI
                </Text>
              </Title>

              <Text
                size="xl"
                c="rgba(255,255,255,0.8)"
                ta="center"
                maw={550}
                lh={1.6}
              >
                Track production, manage earnings, and receive AI guidance —
                all in one beautiful platform built for artisans.
              </Text>

              <Group mt="md">
                <Button
                  size="xl"
                  radius="xl"
                  variant="white"
                  color="indigo"
                  rightSection={<IconArrowRight size={20} />}
                  onClick={() => navigate('/register')}
                  styles={{ root: { fontWeight: 700 } }}
                >
                  Get Started
                </Button>
                <Button
                  size="xl"
                  radius="xl"
                  variant="outline"
                  color="white"
                  onClick={() => navigate('/login')}
                  styles={{
                    root: {
                      borderColor: 'rgba(255,255,255,0.4)',
                      color: 'white',
                      '&:hover': { background: 'rgba(255,255,255,0.1)' },
                    },
                  }}
                >
                  Try AI Assistant
                </Button>
              </Group>
            </Stack>
          </Center>
        </Container>

        {/* Wave divider */}
        <svg
          viewBox="0 0 1440 120"
          style={{ display: 'block', marginBottom: -1 }}
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,60 1440,80 L1440,120 L0,120 Z"
            fill="#f8fafc"
          />
        </svg>
      </Box>

      {/* Features Section */}
      <Box py={80} bg="#f8fafc">
        <Container size="lg">
          <Stack align="center" mb={50}>
            <Badge variant="light" color="indigo" size="lg">Features</Badge>
            <Title order={2} ta="center" fz={{ base: 28, sm: 36 }}>
              Everything You Need to{' '}
              <Text span c="indigo" inherit>Grow Your Business</Text>
            </Title>
            <Text size="lg" c="dimmed" ta="center" maw={600}>
              From tracking daily production to getting AI-powered insights —
              we've got everything covered.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
            {features.map((feature) => (
              <Paper
                key={feature.title}
                p="xl"
                shadow="sm"
                className="hover-lift"
                withBorder
                style={{ borderColor: 'transparent' }}
              >
                <ThemeIcon size={50} radius="md" variant="light" color={feature.color} mb="md">
                  <feature.icon size={26} stroke={1.5} />
                </ThemeIcon>
                <Text size="lg" fw={600} mb="xs">{feature.title}</Text>
                <Text size="sm" c="dimmed" lh={1.6}>{feature.description}</Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box py={80} style={{
        background: 'linear-gradient(135deg, #4f46e5 0%, #059669 100%)',
      }}>
        <Container size="sm">
          <Stack align="center" gap="lg">
            <Title order={2} c="white" ta="center" fz={{ base: 28, sm: 36 }}>
              Ready to Digitize Your Craft?
            </Title>
            <Text size="lg" c="rgba(255,255,255,0.8)" ta="center">
              Join hundreds of artisans who are already managing their work smarter.
            </Text>
            <Button
              size="xl"
              radius="xl"
              variant="white"
              color="indigo"
              rightSection={<IconArrowRight size={20} />}
              onClick={() => navigate('/register')}
            >
              Start For Free
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Footer */}
      <Box py="xl" bg="#f8fafc">
        <Container size="lg">
          <Center>
            <Text size="sm" c="dimmed">
              © 2026 Smart Artisan Assistant. Built with ❤️ for artisans.
            </Text>
          </Center>
        </Container>
      </Box>
    </div>
  );
}
