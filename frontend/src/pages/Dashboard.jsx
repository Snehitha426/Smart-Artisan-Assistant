// src/pages/Dashboard.jsx — Main dashboard with analytics cards and charts
import { useEffect, useState } from 'react';
import { SimpleGrid, Title, Text, Stack, Paper, Group, Skeleton, ThemeIcon, Box } from '@mantine/core';
import { BarChart, LineChart, DonutChart } from '@mantine/charts';
import { notifications } from '@mantine/notifications';
import {
  IconPackage, IconCash, IconBoxMultiple,
  IconClock, IconRobot, IconTrendingUp,
} from '@tabler/icons-react';
import StatsCard from '../components/StatsCard';
import { reportService } from '../services/reportService';
import { productionService } from '../services/productionService';
import { paymentService } from '../services/paymentService';
import { materialService } from '../services/materialService';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    todayProduction: 0,
    weeklyEarnings: 0,
    materialsUsed: 0,
    pendingPayments: 0,
  });
  const [productionChart, setProductionChart] = useState([]);
  const [earningsChart, setEarningsChart] = useState([]);
  const [paymentStatusChart, setPaymentStatusChart] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Fetch all data in parallel
      const [weeklyRes, paymentsRes, materialsRes] = await Promise.all([
        reportService.getWeekly().catch(() => ({ data: { summary: {}, charts: {} } })),
        paymentService.getAll().catch(() => ({ data: { payments: [], analytics: {} } })),
        materialService.getAll().catch(() => ({ data: [] })),
      ]);

      const weekly = weeklyRes.data;
      const paymentData = paymentsRes.data;
      const materials = materialsRes.data;

      // Set stats
      setStats({
        todayProduction: weekly.summary?.totalProduction || 0,
        weeklyEarnings: paymentData.analytics?.totalEarnings || 0,
        materialsUsed: materials.length || 0,
        pendingPayments: paymentData.analytics?.pendingBalance || 0,
      });

      // Production chart data
      if (weekly.charts?.productionChart?.length) {
        setProductionChart(weekly.charts.productionChart.map((d) => ({
          date: d.date?.split('-').slice(1).join('/') || d.date,
          Production: d.quantity,
        })));
      } else {
        // Demo data for empty state
        setProductionChart([
          { date: 'Mon', Production: 0 },
          { date: 'Tue', Production: 0 },
          { date: 'Wed', Production: 0 },
          { date: 'Thu', Production: 0 },
          { date: 'Fri', Production: 0 },
        ]);
      }

      // Earnings chart
      if (weekly.charts?.earningsChart?.length) {
        setEarningsChart(weekly.charts.earningsChart.map((d) => ({
          week: d.week,
          Earnings: d.amount,
        })));
      } else {
        setEarningsChart([
          { week: 'Week 1', Earnings: 0 },
          { week: 'Week 2', Earnings: 0 },
          { week: 'Week 3', Earnings: 0 },
          { week: 'Week 4', Earnings: 0 },
        ]);
      }

      // Payment status donut
      const paid = paymentData.payments?.filter((p) => p.status === 'Paid').length || 0;
      const pending = paymentData.payments?.filter((p) => p.status === 'Pending').length || 0;
      const partial = paymentData.payments?.filter((p) => p.status === 'Partially Paid').length || 0;
      setPaymentStatusChart([
        { name: 'Paid', value: paid || 1, color: 'teal.6' },
        { name: 'Pending', value: pending || 1, color: 'yellow.6' },
        { name: 'Partial', value: partial || 1, color: 'orange.6' },
      ]);
    } catch (error) {
      console.error('Dashboard load error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Stack gap="lg">
        <Skeleton height={30} width={200} />
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} height={140} radius="md" />)}
        </SimpleGrid>
        <SimpleGrid cols={{ base: 1, md: 2 }}>
          <Skeleton height={300} radius="md" />
          <Skeleton height={300} radius="md" />
        </SimpleGrid>
      </Stack>
    );
  }

  return (
    <Stack gap="lg">
      {/* Page Header */}
      <div>
        <Title order={2} fw={700}>Dashboard</Title>
        <Text c="dimmed" size="sm">Welcome back! Here's your overview.</Text>
      </div>

      {/* Stats Cards */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }}>
        <StatsCard
          title="Weekly Production"
          value={stats.todayProduction}
          icon={IconPackage}
          color="violet"
          subtitle="items this week"
        />
        <StatsCard
          title="Total Earnings"
          value={`₹${stats.weeklyEarnings.toLocaleString()}`}
          icon={IconCash}
          color="teal"
          subtitle="earned so far"
        />
        <StatsCard
          title="Materials"
          value={stats.materialsUsed}
          icon={IconBoxMultiple}
          color="blue"
          subtitle="items tracked"
        />
        <StatsCard
          title="Pending Payments"
          value={`₹${stats.pendingPayments.toLocaleString()}`}
          icon={IconClock}
          color="orange"
          subtitle="awaiting payment"
        />
      </SimpleGrid>

      {/* AI Suggestion Card */}
      <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent', borderLeft: '4px solid var(--mantine-color-grape-6)' }}>
        <Group>
          <ThemeIcon size={40} radius="md" variant="light" color="grape">
            <IconRobot size={22} />
          </ThemeIcon>
          <div>
            <Text size="sm" fw={600} c="grape.7">AI Suggestion</Text>
            <Text size="sm" c="dimmed">
              💡 Try uploading product images to get AI-powered quality analysis and pricing suggestions!
            </Text>
          </div>
        </Group>
      </Paper>

      {/* Charts */}
      <SimpleGrid cols={{ base: 1, md: 2 }}>
        {/* Weekly Production Chart */}
        <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
          <Group mb="md">
            <ThemeIcon size={32} radius="md" variant="light" color="indigo">
              <IconTrendingUp size={18} />
            </ThemeIcon>
            <Text fw={600}>Weekly Production</Text>
          </Group>
          <BarChart
            h={250}
            data={productionChart}
            dataKey="date"
            series={[{ name: 'Production', color: 'indigo.6' }]}
            tickLine="y"
            gridAxis="y"
          />
        </Paper>

        {/* Earnings Chart */}
        <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
          <Group mb="md">
            <ThemeIcon size={32} radius="md" variant="light" color="teal">
              <IconCash size={18} />
            </ThemeIcon>
            <Text fw={600}>Earnings Trend</Text>
          </Group>
          <LineChart
            h={250}
            data={earningsChart}
            dataKey="week"
            series={[{ name: 'Earnings', color: 'teal.6' }]}
            curveType="monotone"
            tickLine="y"
            gridAxis="y"
          />
        </Paper>
      </SimpleGrid>

      {/* Payment Status Donut */}
      <Paper p="lg" shadow="sm" withBorder style={{ borderColor: 'transparent' }}>
        <Text fw={600} mb="md">Payment Status Distribution</Text>
        <Group justify="center">
          <DonutChart
            h={200}
            data={paymentStatusChart}
            withLabelsLine
            withLabels
            thickness={30}
          />
        </Group>
      </Paper>
    </Stack>
  );
}
