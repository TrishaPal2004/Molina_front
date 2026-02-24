import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';

import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import '../../styles/Reports.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const Reports = () => {
  const { loads, employees, carriers } = useApp();
  const [dateRange, setDateRange] = useState('month');

  // Calculate statistics
  const stats = useMemo(() => {
    const totalRevenue = loads.reduce((sum, load) => sum + (load.revenue || 0), 0);
    const totalCommission = loads.reduce((sum, load) => sum + (load.commission || 0), 0);
    const averagePerLoad = loads.length > 0 ? totalRevenue / loads.length : 0;

    const statusCount = {
      'Booked': loads.filter(l => l.status === 'Booked').length,
      'In Transit': loads.filter(l => l.status === 'In Transit').length,
      'Delivered': loads.filter(l => l.status === 'Delivered').length
    };

    return {
      totalRevenue,
      totalCommission,
      averagePerLoad,
      totalLoads: loads.length,
      statusCount
    };
  }, [loads]);

  // Data for Load Status Chart
  const statusChartData = {
    labels: ['Booked', 'In Transit', 'Delivered'],
    datasets: [
      {
        label: 'Load Status',
        data: [
          stats.statusCount['Booked'],
          stats.statusCount['In Transit'],
          stats.statusCount['Delivered']
        ],
        backgroundColor: [
          '#3498db',
          '#f39c12',
          '#2ecc71'
        ],
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  // Data for Revenue Chart
  const revenueChartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [2500, 3200, 2800, 3500],
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Commission ($)',
        data: [250, 320, 280, 350],
        borderColor: '#2ecc71',
        backgroundColor: 'rgba(46, 204, 113, 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  // Data for Performance by Dispatcher
  const dispatcherLoads = employees
    .filter(e => e.role === 'Dispatcher')
    .map(dispatcher => ({
      name: dispatcher.fullName,
      loads: loads.filter(l => l.dispatcherId === dispatcher.id).length
    }));

  const performanceChartData = {
    labels: dispatcherLoads.map(d => d.name),
    datasets: [
      {
        label: 'Loads Assigned',
        data: dispatcherLoads.map(d => d.loads),
        backgroundColor: '#9b59b6',
        borderColor: '#fff',
        borderWidth: 2
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top'
      }
    }
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <h1>Reports & Analytics</h1>
        <select value={dateRange} onChange={(e) => setDateRange(e.target.value)} className="date-range-select">
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <h3>Total Revenue</h3>
          <p className="metric-value">${stats.totalRevenue.toLocaleString()}</p>
          <small>All time</small>
        </div>
        <div className="metric-card">
          <h3>Total Commission</h3>
          <p className="metric-value">${stats.totalCommission.toLocaleString()}</p>
          <small>All time</small>
        </div>
        <div className="metric-card">
          <h3>Avg Revenue/Load</h3>
          <p className="metric-value">${stats.averagePerLoad.toLocaleString()}</p>
          <small>Average</small>
        </div>
        <div className="metric-card">
          <h3>Total Loads</h3>
          <p className="metric-value">{stats.totalLoads}</p>
          <small>Processed</small>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-container">
          <h2>Load Status Distribution</h2>
          <div style={{ position: 'relative', height: '300px' }}>
            <Doughnut data={statusChartData} options={{ ...chartOptions, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="chart-container">
          <h2>Revenue Trend</h2>
          <div style={{ position: 'relative', height: '300px' }}>
            <Line data={revenueChartData} options={{ ...chartOptions, maintainAspectRatio: false }} />
          </div>
        </div>

        {dispatcherLoads.length > 0 && (
          <div className="chart-container">
            <h2>Dispatcher Performance</h2>
            <div style={{ position: 'relative', height: '300px' }}>
              <Bar data={performanceChartData} options={{ ...chartOptions, maintainAspectRatio: false }} />
            </div>
          </div>
        )}
      </div>

      {/* Load Summary Table */}
      <div className="report-section">
        <h2>Recent Loads Summary</h2>
        <div className="table-container">
          <table className="report-table">
            <thead>
              <tr>
                <th>Shipper</th>
                <th>Carrier</th>
                <th>Status</th>
                <th>Revenue</th>
                <th>Commission</th>
                <th>Pickup Date</th>
              </tr>
            </thead>
            <tbody>
              {loads.length > 0 ? (
                loads.slice(0, 10).map(load => (
                  <tr key={load.id}>
                    <td>{load.shipperName}</td>
                    <td>
                      {carriers.find(c => c.id === load.carrierId)?.companyName || 'N/A'}
                    </td>
                    <td>
                      <span className={`status-badge status-${load.status.toLowerCase().replace(' ', '-')}`}>
                        {load.status}
                      </span>
                    </td>
                    <td>${load.revenue?.toLocaleString()}</td>
                    <td>${load.commission?.toLocaleString()}</td>
                    <td>{new Date(load.pickupDate).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', color: '#7f8c8d', padding: '2rem' }}>
                    No loads data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
