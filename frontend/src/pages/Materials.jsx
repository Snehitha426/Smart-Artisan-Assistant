// src/pages/Materials.jsx — Material inventory tracking
import { useEffect, useState } from 'react';
import {
  Stack, Title, Text, Button, Group, Paper, Table, TextInput,
  NumberInput, Modal, ActionIcon, LoadingOverlay, Badge, SimpleGrid, Alert,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconPlus, IconEdit, IconTrash, IconAlertTriangle, IconBoxMultiple } from '@tabler/icons-react';
import EmptyState from '../components/EmptyState';
import StatsCard from '../components/StatsCard';
import { materialService } from '../services/materialService';

export default function Materials() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ materialName: '', quantity: 1, cost: 0, supplier: '' });

  useEffect(() => { loadMaterials(); }, []);

  const loadMaterials = async () => {
    try {
      setLoading(true);
      const { data } = await materialService.getAll();
      setMaterials(data);
    } catch (error) {
      notifications.show({ title: 'Error', message: 'Failed to load materials', color: 'red' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => { setForm({ materialName: '', quantity: 1, cost: 0, supplier: '' }); setEditing(null); };

  const openEdit = (m) => {
    setEditing(m._id);
    setForm({ materialName: m.materialName, quantity: m.quantity, cost: m.cost, supplier: m.supplier || '' });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.materialName) {
      notifications.show({ title: 'Error', message: 'Material name is required', color: 'red' }); return;
    }
    setSaving(true);
    try {
      if (editing) {
        await materialService.update(editing, form);
        notifications.show({ title: 'Updated', message: 'Material updated', color: 'teal' });
      } else {
        await materialService.create(form);
        notifications.show({ title: 'Added', message: 'Material added', color: 'teal' });
      }
      setModalOpen(false); resetForm(); loadMaterials();
    } catch (error) {
      notifications.show({ title: 'Error', message: 'Failed to save', color: 'red' });
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await materialService.delete(id);
      notifications.show({ title: 'Deleted', message: 'Material removed', color: 'orange' });
      setDeleteModal(null); loadMaterials();
    } catch (error) {
      notifications.show({ title: 'Error', message: 'Failed to delete', color: 'red' });
    }
  };

  const totalCost = materials.reduce((s, m) => s + m.cost, 0);
  const lowStockCount = materials.filter((m) => m.lowStock).length;

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <div>
          <Title order={2}>Materials</Title>
          <Text c="dimmed" size="sm">Track your inventory and expenses</Text>
        </div>
        <Button leftSection={<IconPlus size={18} />} onClick={() => { resetForm(); setModalOpen(true); }}>
          Add Material
        </Button>
      </Group>

      {/* Stats */}
      <SimpleGrid cols={{ base: 1, sm: 3 }}>
        <StatsCard title="Total Materials" value={materials.length} icon={IconBoxMultiple} color="blue" />
        <StatsCard title="Total Expense" value={`₹${totalCost.toLocaleString()}`} icon={IconBoxMultiple} color="teal" />
        <StatsCard title="Low Stock Items" value={lowStockCount} icon={IconAlertTriangle} color={lowStockCount > 0 ? 'red' : 'gray'} />
      </SimpleGrid>

      {/* Low stock warning */}
      {lowStockCount > 0 && (
        <Alert icon={<IconAlertTriangle />} color="orange" title="Low Stock Warning" variant="light">
          {lowStockCount} material(s) are running low (quantity &lt; 5). Consider restocking soon.
        </Alert>
      )}

      {/* Table */}
      <Paper shadow="sm" withBorder style={{ borderColor: 'transparent', position: 'relative' }}>
        <LoadingOverlay visible={loading} />
        {materials.length === 0 && !loading ? (
          <EmptyState title="No materials" message="Add your first material to start tracking inventory." />
        ) : (
          <Table striped highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Material</Table.Th>
                <Table.Th>Quantity</Table.Th>
                <Table.Th>Cost (₹)</Table.Th>
                <Table.Th>Supplier</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {materials.map((m) => (
                <Table.Tr key={m._id} bg={m.lowStock ? 'red.0' : undefined}>
                  <Table.Td fw={500}>{m.materialName}</Table.Td>
                  <Table.Td>{m.quantity}</Table.Td>
                  <Table.Td>₹{m.cost.toLocaleString()}</Table.Td>
                  <Table.Td><Text size="sm" c="dimmed">{m.supplier || '—'}</Text></Table.Td>
                  <Table.Td>
                    {m.lowStock ? (
                      <Badge color="red" variant="light" size="sm">⚠ Low Stock</Badge>
                    ) : (
                      <Badge color="teal" variant="light" size="sm">✓ In Stock</Badge>
                    )}
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <ActionIcon variant="subtle" color="blue" onClick={() => openEdit(m)}><IconEdit size={16} /></ActionIcon>
                      <ActionIcon variant="subtle" color="red" onClick={() => setDeleteModal(m._id)}><IconTrash size={16} /></ActionIcon>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        )}
      </Paper>

      {/* Add/Edit Modal */}
      <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Material' : 'Add Material'}>
        <Stack gap="md">
          <TextInput label="Material Name" placeholder="e.g. Silk Thread" value={form.materialName}
            onChange={(e) => setForm({ ...form, materialName: e.target.value })} required />
          <SimpleGrid cols={2}>
            <NumberInput label="Quantity" value={form.quantity} onChange={(v) => setForm({ ...form, quantity: v })} min={0} />
            <NumberInput label="Cost (₹)" value={form.cost} onChange={(v) => setForm({ ...form, cost: v })} min={0} prefix="₹" />
          </SimpleGrid>
          <TextInput label="Supplier" placeholder="Supplier name" value={form.supplier}
            onChange={(e) => setForm({ ...form, supplier: e.target.value })} />
          <Group justify="flex-end" mt="sm">
            <Button variant="subtle" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} loading={saving}>{editing ? 'Update' : 'Add'}</Button>
          </Group>
        </Stack>
      </Modal>

      {/* Delete Confirmation */}
      <Modal opened={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Material" size="sm">
        <Text size="sm" mb="lg">Are you sure you want to delete this material?</Text>
        <Group justify="flex-end">
          <Button variant="subtle" onClick={() => setDeleteModal(null)}>Cancel</Button>
          <Button color="red" onClick={() => handleDelete(deleteModal)}>Delete</Button>
        </Group>
      </Modal>
    </Stack>
  );
}
