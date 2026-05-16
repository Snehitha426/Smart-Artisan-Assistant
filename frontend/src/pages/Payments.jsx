// src/pages/Payments.jsx — Payment tracking with status management
import { useEffect, useState } from 'react';
import {
  Stack, Title, Text, Button, Group, Paper, Table, TextInput,
  NumberInput, Modal, ActionIcon, LoadingOverlay, Select, SimpleGrid, SegmentedControl,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconPlus, IconEdit, IconTrash, IconCash, IconClock, IconCheck } from '@tabler/icons-react';
import EmptyState from '../components/EmptyState';
import StatsCard from '../components/StatsCard';
import StatusBadge from '../components/StatusBadge';
import { paymentService } from '../services/paymentService';

export default function Payments() {
  const [data, setData] = useState({ payments: [], analytics: {} });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteModal, setDeleteModal] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ customer: '', amount: 0, status: 'Pending', method: 'Cash' });

  useEffect(() => { loadPayments(); }, [filter]);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const params = filter !== 'all' ? { status: filter } : {};
      const res = await paymentService.getAll(params);
      setData(res.data);
    } catch (err) {
      notifications.show({ title: 'Error', message: 'Failed to load payments', color: 'red' });
    } finally { setLoading(false); }
  };

  const resetForm = () => { setForm({ customer: '', amount: 0, status: 'Pending', method: 'Cash' }); setEditing(null); };

  const openEdit = (p) => {
    setEditing(p._id);
    setForm({ customer: p.customer, amount: p.amount, status: p.status, method: p.method });
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.customer || !form.amount) return;
    setSaving(true);
    try {
      if (editing) await paymentService.update(editing, form);
      else await paymentService.create(form);
      notifications.show({ title: 'Success', message: editing ? 'Payment updated' : 'Payment recorded', color: 'teal' });
      setModalOpen(false); resetForm(); loadPayments();
    } catch (err) {
      notifications.show({ title: 'Error', message: 'Failed to save', color: 'red' });
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await paymentService.delete(id);
      notifications.show({ title: 'Deleted', message: 'Payment removed', color: 'orange' });
      setDeleteModal(null); loadPayments();
    } catch (err) {
      notifications.show({ title: 'Error', message: 'Failed to delete', color: 'red' });
    }
  };

  const a = data.analytics || {};

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <div><Title order={2}>Payments</Title><Text c="dimmed" size="sm">Track customer payments and earnings</Text></div>
        <Button leftSection={<IconPlus size={18} />} onClick={() => { resetForm(); setModalOpen(true); }}>Add Payment</Button>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 3 }}>
        <StatsCard title="Total Earnings" value={`₹${(a.totalEarnings||0).toLocaleString()}`} icon={IconCheck} color="teal" />
        <StatsCard title="Pending" value={`₹${(a.pendingBalance||0).toLocaleString()}`} icon={IconClock} color="yellow" />
        <StatsCard title="Total Payments" value={a.totalPayments||0} icon={IconCash} color="indigo" />
      </SimpleGrid>

      <SegmentedControl value={filter} onChange={setFilter} data={[
        { label: 'All', value: 'all' }, { label: '✅ Paid', value: 'Paid' },
        { label: '⏳ Pending', value: 'Pending' }, { label: '🔶 Partial', value: 'Partially Paid' },
      ]} style={{ maxWidth: 500 }} />

      <Paper shadow="sm" withBorder style={{ borderColor: 'transparent', position: 'relative' }}>
        <LoadingOverlay visible={loading} />
        {data.payments?.length === 0 && !loading ? (
          <EmptyState title="No payments" message="Record your first payment." icon={IconCash} />
        ) : (
          <Table striped highlightOnHover>
            <Table.Thead><Table.Tr>
              <Table.Th>Customer</Table.Th><Table.Th>Amount</Table.Th><Table.Th>Status</Table.Th>
              <Table.Th>Method</Table.Th><Table.Th>Date</Table.Th><Table.Th>Actions</Table.Th>
            </Table.Tr></Table.Thead>
            <Table.Tbody>{data.payments?.map((p) => (
              <Table.Tr key={p._id}>
                <Table.Td fw={500}>{p.customer}</Table.Td>
                <Table.Td>₹{p.amount.toLocaleString()}</Table.Td>
                <Table.Td><StatusBadge status={p.status} /></Table.Td>
                <Table.Td>{p.method}</Table.Td>
                <Table.Td>{new Date(p.date).toLocaleDateString()}</Table.Td>
                <Table.Td><Group gap="xs">
                  <ActionIcon variant="subtle" color="blue" onClick={() => openEdit(p)}><IconEdit size={16} /></ActionIcon>
                  <ActionIcon variant="subtle" color="red" onClick={() => setDeleteModal(p._id)}><IconTrash size={16} /></ActionIcon>
                </Group></Table.Td>
              </Table.Tr>
            ))}</Table.Tbody>
          </Table>
        )}
      </Paper>

      <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Payment' : 'Add Payment'}>
        <Stack gap="md">
          <TextInput label="Customer" value={form.customer} onChange={(e) => setForm({...form, customer: e.target.value})} required />
          <NumberInput label="Amount (₹)" value={form.amount} onChange={(v) => setForm({...form, amount: v})} min={0} prefix="₹" />
          <SimpleGrid cols={2}>
            <Select label="Status" value={form.status} onChange={(v) => setForm({...form, status: v})} data={['Paid','Pending','Partially Paid']} />
            <Select label="Method" value={form.method} onChange={(v) => setForm({...form, method: v})} data={['Cash','UPI','Bank Transfer','Other']} />
          </SimpleGrid>
          <Group justify="flex-end"><Button variant="subtle" onClick={() => setModalOpen(false)}>Cancel</Button>
          <Button onClick={handleSubmit} loading={saving}>{editing ? 'Update' : 'Add'}</Button></Group>
        </Stack>
      </Modal>

      <Modal opened={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Payment" size="sm">
        <Text size="sm" mb="lg">Delete this payment record?</Text>
        <Group justify="flex-end"><Button variant="subtle" onClick={() => setDeleteModal(null)}>Cancel</Button>
        <Button color="red" onClick={() => handleDelete(deleteModal)}>Delete</Button></Group>
      </Modal>
    </Stack>
  );
}
