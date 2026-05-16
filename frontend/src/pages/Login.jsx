// src/pages/Login.jsx — Login page with email/password and Google OAuth
import { useState } from 'react';
import { Paper, TextInput, PasswordInput, Button, Text, Anchor, Divider, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authService.login({ email, password });
      login(data, data.token);
      notifications.show({ title: 'Welcome back!', message: `Hello, ${data.name}`, color: 'teal' });
      navigate('/dashboard');
    } catch (error) {
      notifications.show({
        title: 'Login Failed',
        message: error.response?.data?.message || 'Invalid credentials',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      // Decode the Google JWT to get user info
      const decoded = parseJwt(credentialResponse.credential);
      const { data } = await authService.googleAuth({
        name: decoded.name,
        email: decoded.email,
        googleId: decoded.sub,
        avatar: decoded.picture,
      });
      login(data, data.token);
      notifications.show({ title: 'Welcome!', message: `Hello, ${data.name}`, color: 'teal' });
      navigate('/dashboard');
    } catch (error) {
      notifications.show({
        title: 'Google Login Failed',
        message: error.response?.data?.message || 'Something went wrong',
        color: 'red',
      });
    }
  };

  return (
    <Paper radius="lg" p="xl" shadow="xl" bg="white">
      <Text size="xl" fw={700} ta="center" mb="xs">Welcome Back</Text>
      <Text size="sm" c="dimmed" ta="center" mb="lg">
        Sign in to your account
      </Text>

      {/* Google OAuth */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => notifications.show({ title: 'Error', message: 'Google login failed', color: 'red' })}
          shape="pill"
          size="large"
          width="350"
        />
      </div>

      <Divider label="Or continue with email" labelPosition="center" my="md" />

      <form onSubmit={handleSubmit}>
        <Stack gap="sm">
          <TextInput
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" fullWidth mt="sm" loading={loading} size="md">
            Sign In
          </Button>
        </Stack>
      </form>

      <Text ta="center" mt="md" size="sm">
        Don't have an account?{' '}
        <Anchor component={Link} to="/register" fw={600}>
          Sign Up
        </Anchor>
      </Text>
    </Paper>
  );
}

// Simple JWT decoder (no library needed)
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(window.atob(base64));
  } catch {
    return {};
  }
}
