// src/pages/Register.jsx — Registration page
import { useState } from 'react';
import { Paper, TextInput, PasswordInput, Button, Text, Anchor, Divider, Stack } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password.length < 6) {
      notifications.show({ title: 'Error', message: 'Password must be at least 6 characters', color: 'red' });
      return;
    }
    setLoading(true);
    try {
      const { data } = await authService.register({ name, email, password });
      login(data, data.token);
      notifications.show({ title: 'Account Created!', message: `Welcome, ${data.name}!`, color: 'teal' });
      navigate('/dashboard');
    } catch (error) {
      notifications.show({
        title: 'Registration Failed',
        message: error.response?.data?.message || 'Something went wrong',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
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
        title: 'Google Sign Up Failed',
        message: error.response?.data?.message || 'Something went wrong',
        color: 'red',
      });
    }
  };

  return (
    <Paper radius="lg" p="xl" shadow="xl" bg="white">
      <Text size="xl" fw={700} ta="center" mb="xs">Create Account</Text>
      <Text size="sm" c="dimmed" ta="center" mb="lg">
        Start managing your craft digitally
      </Text>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => notifications.show({ title: 'Error', message: 'Google sign up failed', color: 'red' })}
          shape="pill"
          size="large"
          text="signup_with"
          width="350"
        />
      </div>

      <Divider label="Or register with email" labelPosition="center" my="md" />

      <form onSubmit={handleSubmit}>
        <Stack gap="sm">
          <TextInput
            label="Full Name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit" fullWidth mt="sm" loading={loading} size="md">
            Create Account
          </Button>
        </Stack>
      </form>

      <Text ta="center" mt="md" size="sm">
        Already have an account?{' '}
        <Anchor component={Link} to="/login" fw={600}>
          Sign In
        </Anchor>
      </Text>
    </Paper>
  );
}

function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(window.atob(base64));
  } catch {
    return {};
  }
}
