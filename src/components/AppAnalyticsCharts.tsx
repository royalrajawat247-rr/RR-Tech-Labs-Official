import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart2, TrendingUp } from 'lucide-react';
import type { LanguageCode, SiteDictionary } from '../data/i18n';
import type { AppAnalyticsMap } from '../utils/appAnalytics';
import { buildAppChartData, type AppChartDatum } from '../utils/appAnalyticsCharts';

interface AppAnalyticsChartsProps {
  metrics: AppAnalyticsMap;
  copy: SiteDictionary;
  lang: LanguageCode;
}

interface CustomTooltipPayloadEntry {
  name?: string;
  value?: number;
  color?: string;
  payload?: AppChartDatum;
}

function TelemetryTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadEntry[];
}) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 shadow-lg text-[11px]">
      <div className="font-semibold text-[var(--ink-primary)] mb-1">
        {row?.fullName ?? ''}
      </div>
      <div className="space-y-0.5 tabular-nums">
        {payload.map((entry) => (
          <div
            key={entry.name}
            className="flex items-center justify-between gap-4 text-[var(--ink-muted)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              <span>{entry.name}</span>
            </span>
            <strong className="font-mono font-semibold text-[var(--ink-primary)]">
              {entry.value ?? 0}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppAnalyticsCharts({
  metrics,
  copy,
  lang,
}: AppAnalyticsChartsProps) {
  const data = buildAppChartData(metrics, copy);
  const isHindi = lang === 'hi';

  return (
    <div
      data-testid="app-analytics-charts"
      className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-3"
    >
      {/* Chart 1: Real-Time Downloads & Active User Views per App */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]/60 p-3 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <BarChart2
              className="w-3.5 h-3.5 text-[var(--accent-ink)] shrink-0"
              aria-hidden="true"
            />
            <h3 className="text-xs font-bold text-[var(--ink-primary)] truncate">
              {isHindi
                ? 'डाउनलोड व सक्रिय व्यूज़ तुलना'
                : 'Downloads & Active Views by App'}
            </h3>
          </div>
          <span className="text-[10px] font-mono text-[var(--ink-muted)] shrink-0">
            Recharts
          </span>
        </div>

        <div className="w-full h-[220px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 6, right: 8, left: -18, bottom: 20 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border-hairline)"
                vertical={false}
              />
              <XAxis
                dataKey="shortName"
                tick={{ fontSize: 10, fill: 'var(--ink-muted)' }}
                axisLine={{ stroke: 'var(--border-hairline)' }}
                tickLine={false}
                interval={0}
                angle={-22}
                textAnchor="end"
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 10, fill: 'var(--ink-muted)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={<TelemetryTooltip />}
                cursor={{ fill: 'var(--accent-soft)', opacity: 0.45 }}
              />
              <Legend
                wrapperStyle={{ fontSize: '10.5px', paddingTop: '6px' }}
              />
              <Bar
                dataKey="downloads"
                name={isHindi ? 'डाउनलोड' : 'Downloads'}
                fill="#9D4EDD"
                radius={[4, 4, 0, 0]}
                maxBarSize={22}
              />
              <Bar
                dataKey="views"
                name={isHindi ? 'सक्रिय व्यूज़' : 'Active Views'}
                fill="#0EA5E9"
                radius={[4, 4, 0, 0]}
                maxBarSize={22}
              />
              <Bar
                dataKey="slideInteractions"
                name={isHindi ? 'स्लाइड' : 'Slides'}
                fill="#10B981"
                radius={[4, 4, 0, 0]}
                maxBarSize={22}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Total Active Deployment Engagement Curve */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)]/60 p-3 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <TrendingUp
              className="w-3.5 h-3.5 text-emerald-500 shrink-0"
              aria-hidden="true"
            />
            <h3 className="text-xs font-bold text-[var(--ink-primary)] truncate">
              {isHindi
                ? 'कुल सक्रिय इंटरैक्शन वितरण'
                : 'Active Deployment Interactions'}
            </h3>
          </div>
          <span className="text-[10px] font-mono text-[var(--ink-muted)] shrink-0">
            Live
          </span>
        </div>

        <div className="w-full h-[220px] min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 6, right: 8, left: -18, bottom: 20 }}
            >
              <defs>
                <linearGradient id="rrActiveGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#9D4EDD" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#9D4EDD" stopOpacity={0.04} />
                </linearGradient>
                <linearGradient id="rrViewsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border-hairline)"
                vertical={false}
              />
              <XAxis
                dataKey="shortName"
                tick={{ fontSize: 10, fill: 'var(--ink-muted)' }}
                axisLine={{ stroke: 'var(--border-hairline)' }}
                tickLine={false}
                interval={0}
                angle={-22}
                textAnchor="end"
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 10, fill: 'var(--ink-muted)' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<TelemetryTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: '10.5px', paddingTop: '6px' }}
              />
              <Area
                type="monotone"
                dataKey="activeInteractions"
                name={isHindi ? 'कुल इंटरैक्शन' : 'Total Active'}
                stroke="#9D4EDD"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#rrActiveGrad)"
              />
              <Area
                type="monotone"
                dataKey="views"
                name={isHindi ? 'व्यूज़' : 'Views'}
                stroke="#10B981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#rrViewsGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
