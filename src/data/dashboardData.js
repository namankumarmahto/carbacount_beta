export const modules = ['Collect & update data', 'Measure emissions', 'Report emissions', 'Reduce emissions'];

export const trendPoints = [28, 31, 34, 32, 36, 39, 37, 40, 43, 41, 45, 48];

export const sourceShare = [
  { label: 'Boiler Units', value: 32, color: '#0ea45e' },
  { label: 'Generators', value: 18, color: '#1f8fb2' },
  { label: 'Electricity', value: 24, color: '#3bb2d1' },
  { label: 'Fleet', value: 14, color: '#6c8bc2' },
  { label: 'Machinery', value: 12, color: '#8cbf7d' }
];

export const departmentBars = [
  { name: 'Plant A', value: 82 },
  { name: 'Plant B', value: 64 },
  { name: 'Plant C', value: 71 },
  { name: 'Logistics', value: 58 },
  { name: 'Utilities', value: 47 }
];

export const comparisonData = [
  { label: 'Month-to-month', left: 81, right: 75 },
  { label: 'Year-to-year', left: 89, right: 78 },
  { label: 'Plant-to-plant', left: 74, right: 69 }
];

export const intensityMetrics = [
  { title: 'Emission per Unit Produced', value: '0.28 tCO2e/unit', spark: [8, 7, 7, 6, 6, 5] },
  { title: 'Emission per Revenue', value: '1.14 kg CO2e / $', spark: [9, 8, 8, 7, 7, 6] },
  { title: 'Emission per Operating Hour', value: '42.8 kg CO2e/h', spark: [10, 9, 9, 8, 8, 7] }
];

export const reportTrend = [48, 46, 45, 43, 41, 39, 38, 36, 35, 34, 33, 31];

export const reportSource = [
  { label: 'Boiler Units', value: 29, color: '#0ea45e' },
  { label: 'Electricity', value: 26, color: '#1f8fb2' },
  { label: 'Transportation', value: 18, color: '#5fa8cf' },
  { label: 'Generators', value: 15, color: '#7aa389' },
  { label: 'Process Emissions', value: 12, color: '#8ba4cf' }
];

export const reportBars = [
  { unit: 'Plant A', value: 82 },
  { unit: 'Plant B', value: 71 },
  { unit: 'Plant C', value: 66 },
  { unit: 'Utilities', value: 58 },
  { unit: 'Logistics', value: 51 }
];

export const hotspots = [
  { name: 'Boiler Units', contribution: 31, rate: '142 kg CO2e/h', trend: 'up', intensity: '0.82 tCO2e/unit' },
  { name: 'Diesel Generators', contribution: 24, rate: '118 kg CO2e/h', trend: 'up', intensity: '0.67 tCO2e/unit' },
  { name: 'Transportation Fleet', contribution: 18, rate: '86 kg CO2e/h', trend: 'down', intensity: '0.45 tCO2e/km' },
  { name: 'Grid Electricity', contribution: 17, rate: '79 kg CO2e/h', trend: 'down', intensity: '0.38 tCO2e/MWh' },
  { name: 'Process Emissions', contribution: 10, rate: '52 kg CO2e/h', trend: 'flat', intensity: '0.27 tCO2e/unit' }
];

export const recommendationCards = [
  { title: 'Boiler efficiency recovery', text: 'Schedule preventive burner tuning for Boiler Unit 2 due to declining thermal efficiency.', reduction: '420 tCO2e/year', savings: '₹24.6L/year', roi: '7 months', difficulty: 'Medium' },
  { title: 'Peak-hour load shifting', text: 'Shift non-critical power demand to off-peak intervals to reduce grid intensity impact.', reduction: '290 tCO2e/year', savings: '₹17.8L/year', roi: '5 months', difficulty: 'Low' },
  { title: 'Diesel optimization plan', text: 'Reduce idle runtime for backup generators and optimize dispatch cycles using live demand forecasts.', reduction: '510 tCO2e/year', savings: '₹31.2L/year', roi: '8 months', difficulty: 'Medium' },
  { title: 'Renewable blending pilot', text: 'Introduce partial renewable integration for utility loads at Plant B and Plant C.', reduction: '780 tCO2e/year', savings: '₹42.5L/year', roi: '14 months', difficulty: 'High' }
];

export const actionPlan = [
  { name: 'Boiler 2 combustion optimization', dept: 'Operations', deadline: '2026-04-30', reduction: '220 tCO2e', status: 'In Progress', progress: 62 },
  { name: 'Generator runtime scheduler', dept: 'Engineering', deadline: '2026-05-12', reduction: '180 tCO2e', status: 'Pending', progress: 18 },
  { name: 'Fleet route optimization V2', dept: 'Logistics', deadline: '2026-06-01', reduction: '145 tCO2e', status: 'In Progress', progress: 44 },
  { name: 'Solar integration phase-1', dept: 'Energy Management', deadline: '2026-08-15', reduction: '540 tCO2e', status: 'Completed', progress: 100 }
];

export const thresholdAlerts = [
  'Boiler Unit 2 exceeding optimal emission range by 14%',
  'Diesel Generator 3 fuel intensity spike detected',
  'Transportation Fleet segment showing abnormal idle emissions'
];

export const devices = [
  { name: 'Boiler Emission Sensor', status: 'online', metric: 'CO2 output', value: '214 kg/h', temp: '186 C' },
  { name: 'Smart Energy Meter', status: 'online', metric: 'Electricity', value: '1,240 kWh', temp: 'Stable' },
  { name: 'Generator Monitor', status: 'offline', metric: 'Fuel flow', value: '32 L/h', temp: 'N/A' },
  { name: 'Stack Emission Sensor', status: 'online', metric: 'NOx/CO2', value: '92 ppm / 318 kg/h', temp: '221 C' },
  { name: 'Fleet GPS Tracker', status: 'online', metric: 'Operating hours', value: '18.4 h/day', temp: 'Route live' }
];

export const uploadHistory = [
  { file: 'scope2_utility_march.xlsx', by: 'Aditi Sharma', date: '2026-02-24 09:42', status: 'Processed' },
  { file: 'fleet_fuel_feb.csv', by: 'Rohan Mehta', date: '2026-02-24 11:08', status: 'Pending' },
  { file: 'generator_logs_q1.pdf', by: 'Ops Team', date: '2026-02-25 08:15', status: 'Error' }
];
