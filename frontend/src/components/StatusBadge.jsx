// src/components/StatusBadge.jsx — Payment status badge
import { Badge } from '@mantine/core';

const statusConfig = {
  Paid: { color: 'teal', label: '✅ Paid' },
  Pending: { color: 'yellow', label: '⏳ Pending' },
  'Partially Paid': { color: 'orange', label: '🔶 Partial' },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || { color: 'gray', label: status };
  return (
    <Badge variant="light" color={config.color} size="sm">
      {config.label}
    </Badge>
  );
}
