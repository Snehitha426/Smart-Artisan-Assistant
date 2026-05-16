// src/pages/AIAssistant.jsx — AI chatbot and image analysis
import { useState, useRef, useEffect } from 'react';
import { Stack, Title, Text, Paper, Tabs, TextInput, Button, Group, ScrollArea, Box, LoadingOverlay, ThemeIcon } from '@mantine/core';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { notifications } from '@mantine/notifications';
import { IconRobot, IconSend, IconPhoto, IconUpload, IconMessageCircle, IconUser, IconSparkles } from '@tabler/icons-react';
import { aiService } from '../services/aiService';

const suggestedQuestions = [
  'How can I improve my product quality?',
  'How should I price my handmade items?',
  'Which materials are cost-effective?',
  'How do I increase my sales?',
  'Tips for better product photography?',
];

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I\'m your AI assistant. Ask me anything about improving your craft, pricing, materials, or growing your business! 🎨' },
  ]);
  const [input, setInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imageResult, setImageResult] = useState(null);
  const [imageLoading, setImageLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setChatLoading(true);
    try {
      const { data } = await aiService.chat(msg);
      setMessages(prev => [...prev, { role: 'ai', text: data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally { setChatLoading(false); }
  };

  const analyzeImage = async () => {
    if (!imageFile) return;
    setImageLoading(true); setImageResult(null);
    try {
      const fd = new FormData();
      fd.append('image', imageFile);
      const { data } = await aiService.imageAnalysis(fd);
      setImageResult(data.response);
    } catch (err) {
      notifications.show({ title: 'Error', message: 'Image analysis failed', color: 'red' });
    } finally { setImageLoading(false); }
  };

  return (
    <Stack gap="lg">
      <div><Title order={2}>AI Assistant</Title><Text c="dimmed" size="sm">Get AI-powered advice and image analysis</Text></div>

      <Tabs defaultValue="chat" variant="pills" color="indigo">
        <Tabs.List mb="md">
          <Tabs.Tab value="chat" leftSection={<IconMessageCircle size={16} />}>Chatbot</Tabs.Tab>
          <Tabs.Tab value="image" leftSection={<IconPhoto size={16} />}>Image Analysis</Tabs.Tab>
        </Tabs.List>

        {/* Chat Tab */}
        <Tabs.Panel value="chat">
          <Paper shadow="sm" withBorder style={{ borderColor: 'transparent', height: 500, display: 'flex', flexDirection: 'column' }}>
            <ScrollArea flex={1} p="md" viewportRef={scrollRef}>
              <Stack gap="md">
                {messages.map((m, i) => (
                  <div key={i} className="chat-message" style={{
                    display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
                  }}>
                    <Group align="flex-start" gap="xs" maw="80%" wrap="nowrap">
                      {m.role === 'ai' && (
                        <ThemeIcon size={32} radius="xl" variant="light" color="grape" mt={4}>
                          <IconRobot size={18} />
                        </ThemeIcon>
                      )}
                      <Paper p="sm" radius="lg" bg={m.role === 'user' ? 'indigo.6' : 'gray.0'}
                        c={m.role === 'user' ? 'white' : undefined} shadow="xs">
                        <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>{m.text}</Text>
                      </Paper>
                      {m.role === 'user' && (
                        <ThemeIcon size={32} radius="xl" variant="light" color="indigo" mt={4}>
                          <IconUser size={18} />
                        </ThemeIcon>
                      )}
                    </Group>
                  </div>
                ))}
                {chatLoading && (
                  <Group gap="xs"><ThemeIcon size={32} radius="xl" variant="light" color="grape">
                    <IconRobot size={18} /></ThemeIcon>
                    <Paper p="sm" radius="lg" bg="gray.0" shadow="xs">
                      <Text size="sm" c="dimmed">Thinking...</Text>
                    </Paper>
                  </Group>
                )}
              </Stack>
            </ScrollArea>

            {/* Suggested Questions */}
            <Box px="md" pb="xs">
              <ScrollArea type="never">
                <Group gap="xs" wrap="nowrap">
                  {suggestedQuestions.map((q, i) => (
                    <Button key={i} variant="light" size="xs" radius="xl" onClick={() => sendMessage(q)}
                      style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {q}
                    </Button>
                  ))}
                </Group>
              </ScrollArea>
            </Box>

            {/* Input */}
            <Group p="md" pt="xs" style={{ borderTop: '1px solid var(--mantine-color-gray-2)' }}>
              <TextInput flex={1} placeholder="Ask me anything..." value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                disabled={chatLoading} />
              <Button onClick={() => sendMessage()} loading={chatLoading} leftSection={<IconSend size={16} />}>Send</Button>
            </Group>
          </Paper>
        </Tabs.Panel>

        {/* Image Analysis Tab */}
        <Tabs.Panel value="image">
          <Paper shadow="sm" p="lg" withBorder style={{ borderColor: 'transparent', position: 'relative' }}>
            <LoadingOverlay visible={imageLoading} />
            <Stack gap="lg">
              <div>
                <Text fw={600} mb="xs">Upload Product Image</Text>
                <Text size="sm" c="dimmed" mb="md">Get AI analysis: price estimate, quality score, defect detection, and suggestions.</Text>
              </div>

              <Dropzone onDrop={(f) => setImageFile(f[0])} accept={IMAGE_MIME_TYPE} maxSize={5*1024**2} maxFiles={1}>
                <Group justify="center" gap="xl" p="xl" style={{ pointerEvents: 'none' }}>
                  <IconUpload size={40} stroke={1.5} color="var(--mantine-color-indigo-6)" />
                  <div><Text size="md" fw={500}>{imageFile ? imageFile.name : 'Drop image or click to upload'}</Text>
                  <Text size="xs" c="dimmed">Max 5MB • JPEG, PNG, WebP</Text></div>
                </Group>
              </Dropzone>

              {imageFile && (
                <Group>
                  <img src={URL.createObjectURL(imageFile)} alt="preview" style={{ width: 120, height: 120, objectFit: 'cover', borderRadius: 12 }} />
                  <Button onClick={analyzeImage} leftSection={<IconSparkles size={16} />}>Analyze Image</Button>
                </Group>
              )}

              {imageResult && (
                <Paper p="lg" bg="gray.0" radius="md">
                  <Group mb="md"><ThemeIcon variant="light" color="grape"><IconRobot size={18} /></ThemeIcon>
                  <Text fw={600}>AI Analysis Results</Text></Group>
                  <Text size="sm" style={{ whiteSpace: 'pre-wrap' }}>{imageResult}</Text>
                </Paper>
              )}
            </Stack>
          </Paper>
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
