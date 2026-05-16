// src/pages/Reports.jsx — Reports with charts and AI insights
import { useEffect, useState } from 'react';
import { Stack, Title, Text, Paper, Group, SegmentedControl, SimpleGrid, Skeleton, ThemeIcon } from '@mantine/core';
import { BarChart, LineChart, DonutChart } from '@mantine/charts';
import { IconChartBar, IconTrendingUp, IconCoin } from '@tabler/icons-react';
import StatsCard from '../components/StatsCard';
import { reportService } from '../services/reportService';

export default function Reports() {
  const [period, setPeriod] = useState('weekly');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadReport(); }, [period]);

  const loadReport = async () => {
    setLoading(true);
    try {
      const fn = period === 'weekly' ? reportService.getWeekly : reportService.getMonthly;
      const { data } = await fn();
      setReport(data);
    } catch (err) {
      setReport(null);
    } finally { setLoading(false); }
  };

  const s = report?.summary || {};

  return (
    <Stack gap="lg">
      <div><Title order={2}>Reports</Title><Text c="dimmed" size="sm">View analytics and insights</Text></div>

      <SegmentedControl value={period} onChange={setPeriod} data={[
        { label: '📅 Weekly', value: 'weekly' }, { label: '📊 Monthly', value: 'monthly' },
      ]} style={{ maxWidth: 300 }} />

      {loading ? (
        <Stack gap="md">
          <SimpleGrid cols={{ base: 1, sm: 4 }}>{[1,2,3,4].map(i => <Skeleton key={i} h={120} radius="md" />)}</SimpleGrid>
          <Skeleton h={300} radius="md" />
        </Stack>
      ) : (
        <>
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
            <StatsCard title="Production" value={s.totalProduction||0} icon={IconChartBar} color="violet" />
            <StatsCard title="Earnings" value={`₹${(s.totalEarnings||0).toLocaleString()}`} icon={IconCoin} color="teal" />
            <StatsCard title="Material Cost" value={`₹${(s.totalMaterialCost||0).toLocaleString()}`} icon={IconChartBar} color="orange" />
            <StatsCard title="Profit" value={`₹${(s.profit||0).toLocaleString()}`} icon={IconTrendingUp} color={s.profit > 0 ? 'teal' : 'red'} />
          </SimpleGrid>

          <SimpleGrid cols={{ base: 1, md: 2 }}>
            <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
              <Group mb="md"><ThemeIcon variant="light" color="indigo"><IconChartBar size={18} /></ThemeIcon>
              <Text fw={600}>Production Overview</Text></Group>
              <BarChart h={250} data={(report?.charts?.productionChart||[]).map(d => ({
                label: d.date || d.week, Production: d.quantity
              }))} dataKey="label" series={[{ name: 'Production', color: 'indigo.6' }]} tickLine="y" gridAxis="y" />
            </Paper>

            {report?.charts?.earningsChart && (
              <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
                <Group mb="md"><ThemeIcon variant="light" color="teal"><IconTrendingUp size={18} /></ThemeIcon>
                <Text fw={600}>Earnings Trend</Text></Group>
                <LineChart h={250} data={report.charts.earningsChart.map(d => ({
                  label: d.week, Earnings: d.amount
                }))} dataKey="label" series={[{ name: 'Earnings', color: 'teal.6' }]} curveType="monotone" tickLine="y" gridAxis="y" />
              </Paper>
            )}
          </SimpleGrid>

          {report?.charts?.paymentStatus && (
            <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
              <Text fw={600} mb="md">Payment Status</Text>
              <Group justify="center">
                <DonutChart h={200} data={[
                  { name: 'Paid', value: report.charts.paymentStatus.Paid || 0, color: 'teal.6' },
                  { name: 'Pending', value: report.charts.paymentStatus.Pending || 0, color: 'yellow.6' },
                  { name: 'Partial', value: report.charts.paymentStatus['Partially Paid'] || 0, color: 'orange.6' },
                ]} withLabels thickness={30} />
              </Group>
            </Paper>
          )}
        </>
      )}
    </Stack>
  );
}
