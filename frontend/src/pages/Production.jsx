// src/pages/Production.jsx — Production tracking with CRUD
import { useEffect, useState } from 'react';
import {
  Stack, Title, Text, Button, Group, Paper, Table, TextInput,
  Modal, Textarea, NumberInput, ActionIcon, LoadingOverlay, Image,
  SimpleGrid, Badge,
} from '@mantine/core';
import { DateInput } from '@mantine/dates';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { notifications } from '@mantine/notifications';
import { IconPlus, IconSearch, IconEdit, IconTrash, IconUpload, IconPhoto, IconPackage } from '@tabler/icons-react';
import EmptyState from '../components/EmptyState';
import { productionService } from '../services/productionService';

export default function Production() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  // Form state
  const [form, setForm] = useState({
    productName: '', quantity: 1, materials: '', date: new Date(), notes: '', image: null,
  });

  useEffect(() => { loadEntries(); }, []);

  const loadEntries = async () => {
    try {
      setLoading(true);
      const { data } = await productionService.getAll({ search });
      setEntries(data);
    } catch (error) {
      notifications.show({ title: 'Error', message: 'Failed to load production data', color: 'red' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => loadEntries(), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const resetForm = () => {
    setForm({ productName: '', quantity: 1, materials: '', date: new Date(), notes: '', image: null });
    setEditing(null);
  };

  const openAdd = () => { resetForm(); setModalOpen(true); };
  const openEdit = (entry) => {
    setEditing(entry._id);
    setForm({
      productName: entry.productName,
      quantity: entry.quantity,
      materials: entry.materials || '',
      date: new Date(entry.date),
      notes: entry.notes || '',
      image: null,
    });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.productName) {
      notifications.show({ title: 'Error', message: 'Product name is required', color: 'red' });
      return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('productName', form.productName);
      formData.append('quantity', form.quantity);
      formData.append('materials', form.materials);
      formData.append('date', form.date ? form.date.toISOString() : new Date().toISOString());
      formData.append('notes', form.notes);
      if (form.image) formData.append('image', form.image);

      if (editing) {
        await productionService.update(editing, formData);
        notifications.show({ title: 'Updated', message: 'Production entry updated', color: 'teal' });
      } else {
        await productionService.create(formData);
        notifications.show({ title: 'Added', message: 'Production entry added', color: 'teal' });
      }
      setModalOpen(false);
      resetForm();
      loadEntries();
    } catch (error) {
      console.error('Submit Error:', error);
      notifications.show({ title: 'Error', message: error.response?.data?.message || error.message || 'Failed to save', color: 'red' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await productionService.delete(id);
      notifications.show({ title: 'Deleted', message: 'Entry removed', color: 'orange' });
      setDeleteModal(null);
      loadEntries();
    } catch (error) {
      notifications.show({ title: 'Error', message: 'Failed to delete', color: 'red' });
    }
  };

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <div>
          <Title order={2}>Production Tracking</Title>
          <Text c="dimmed" size="sm">Manage your daily production entries</Text>
        </div>
        <Button leftSection={<IconPlus size={18} />} onClick={openAdd}>Add Entry</Button>
      </Group>

      {/* Search */}
      <TextInput
        placeholder="Search by product name..."
        leftSection={<IconSearch size={16} />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        maw={400}
      />

      {/* Table */}
      <Paper shadow="sm" withBorder style={{ borderColor: 'transparent', position: 'relative' }}>
        <LoadingOverlay visible={loading} />
        {entries.length === 0 && !loading ? (
          <EmptyState title="No production entries" message="Start tracking by adding your first production entry." icon={IconPackage} />
        ) : (
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Product</Table.Th>
                <Table.Th>Quantity</Table.Th>
                <Table.Th>Materials</Table.Th>
                <Table.Th>Date</Table.Th>
                <Table.Th>Image</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {entries.map((entry) => (
                <Table.Tr key={entry._id}>
                  <Table.Td fw={500}>{entry.productName}</Table.Td>
                  <Table.Td><Badge variant="light" color="indigo">{entry.quantity}</Badge></Table.Td>
                  <Table.Td><Text size="sm" c="dimmed" lineClamp={1}>{entry.materials || '—'}</Text></Table.Td>
                  <Table.Td><Text size="sm">{new Date(entry.date).toLocaleDateString()}</Text></Table.Td>
                  <Table.Td>
                    {entry.image ? (
                      <Image src={entry.image} w={40} h={40} radius="sm" fit="cover" />
                    ) : (
                      <Text size="xs" c="dimmed">No image</Text>
                    )}
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <ActionIcon variant="subtle" color="blue" onClick={() => openEdit(entry)}>
                        <IconEdit size={16} />
                      </ActionIcon>
                      <ActionIcon variant="subtle" color="red" onClick={() => setDeleteModal(entry._id)}>
                        <IconTrash size={16} />
                      </ActionIcon>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}
      </Paper>

      {/* Add/Edit Modal */}
      <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Entry' : 'Add Production Entry'} size="lg">
        <Stack gap="md">
          <TextInput label="Product Name" placeholder="e.g. Handmade Bag" value={form.productName}
            onChange={(e) => setForm({ ...form, productName: e.target.value })} required />
          <SimpleGrid cols={2}>
            <NumberInput label="Quantity" value={form.quantity} onChange={(val) => setForm({ ...form, quantity: val })} min={0} />
            <DateInput label="Date" value={form.date} onChange={(val) => setForm({ ...form, date: val })} />
          </SimpleGrid>
          <TextInput label="Materials Used" placeholder="e.g. Leather, Thread" value={form.materials}
            onChange={(e) => setForm({ ...form, materials: e.target.value })} />
          <Textarea label="Notes" placeholder="Any additional notes..." value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} />
          <div>
            <Text size="sm" fw={500} mb={4}>Photo</Text>
            <Dropzone onDrop={(files) => setForm({ ...form, image: files[0] })} accept={IMAGE_MIME_TYPE} maxSize={5 * 1024 ** 2} maxFiles={1}>
              <Group justify="center" gap="xl" p="lg" style={{ pointerEvents: 'none' }}>
                <IconUpload size={30} stroke={1.5} />
                <div>
                  <Text size="sm" fw={500}>{form.image ? form.image.name : 'Drop image or click to upload'}</Text>
                  <Text size="xs" c="dimmed">Max 5MB, JPEG/PNG/WebP</Text>
                </div>
              </Group>
            </Dropzone>
          </div>
          <Group justify="flex-end" mt="sm">
            <Button variant="subtle" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} loading={saving}>{editing ? 'Update' : 'Add Entry'}</Button>
          </Group>
        </Stack>
      </Modal>

      {/* Delete Confirmation */}
      <Modal opened={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Entry" size="sm">
        <Text size="sm" mb="lg">Are you sure you want to delete this entry? This action cannot be undone.</Text>
        <Group justify="flex-end">
          <Button variant="subtle" onClick={() => setDeleteModal(null)}>Cancel</Button>
          <Button color="red" onClick={() => handleDelete(deleteModal)}>Delete</Button>
        </Group>
      </Modal>
    </Stack>
  );
}
