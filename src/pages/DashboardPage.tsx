import { usePageTitle } from '@/hooks/usePageTitle'
import StatsCard from '@/components/ui/StatsCard'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const MRR_BY_MONTH = [
  { label: 'Jan', value: 62, amount: '68.420' },
  { label: 'Fev', value: 70, amount: '74.310' },
  { label: 'Mar', value: 65, amount: '71.080' },
  { label: 'Abr', value: 80, amount: '79.560' },
  { label: 'Mai', value: 90, amount: '85.940' },
  { label: 'Jun', value: 100, amount: '87.320' },
]

const PLAN_MIX = [
  { label: 'Start', subs: '610', delta: '+4,1%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Pro', subs: '498', delta: '+9,7%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Business', subs: '141', delta: '+12,3%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Enterprise', subs: '35', delta: '+2,9%', bg: 'bg-info-50 text-info-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const RECENT_SUBS = [
  { id: 1, name: 'Marina Costa', initials: 'MC', plan: 'Pro', amount: '299,00', status: 'Ativa', date: 'Hoje, 09:42' },
  { id: 2, name: 'Lucas Pereira', initials: 'LP', plan: 'Start', amount: '79,00', status: 'Pendente', date: 'Hoje, 08:17' },
  { id: 3, name: 'Aline Souza', initials: 'AS', plan: 'Pro', amount: '299,00', status: 'Ativa', date: 'Ontem, 14:25' },
  { id: 4, name: 'Rafael Lima', initials: 'RL', plan: 'Enterprise', amount: '1.290,00', status: 'Cancelada', date: '25/06/2026' },
  { id: 5, name: 'Bianca Rocha', initials: 'BR', plan: 'Business', amount: '590,00', status: 'Ativa', date: '24/06/2026' },
]

function statusClass(status: string) {
  if (status === 'Ativa') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function DashboardPage() {
  usePageTitle('Dashboard')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">Visão geral das assinaturas e receita dos últimos 30 dias.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="surface-card h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring">
            <option>Últimos 30 dias</option>
            <option>Últimos 7 dias</option>
            <option>Este mês</option>
            <option>Este ano</option>
          </select>
          <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
            <IconBase name="plus" size={16} /> Nova assinatura
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard title="Assinaturas Ativas" value="1.284" icon="refresh" accent="brand" trend="up" trendValue="7,3%" />
        <StatsCard title="MRR" value="R$ 87.320" icon="dollar" accent="success" trend="up" trendValue="4,6%" />
        <StatsCard title="Churn do Mês" value="2,4%" icon="trending-down" accent="error" trend="down" trendValue="0,3 p.p." />
        <StatsCard title="Faturas Pendentes" value="38" icon="clock" accent="warning" trend="up" trendValue="5 a vencer" />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* MRR evolution bar chart */}
        <CardComponent title="Evolução do MRR" subtitle="Receita mensal recorrente — 2026" icon="chart" className="xl:col-span-2">
          <div className="space-y-4">
            {MRR_BY_MONTH.map((row) => (
              <div key={row.label} className="flex items-center gap-4">
                <span className="w-12 text-xs font-medium text-muted">{row.label}</span>
                <div className="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div className="bg-brand-500 transition-all" style={{ width: `${row.value}%` }} />
                </div>
                <span className="w-24 text-right text-sm font-medium text-heading">R$ {row.amount}</span>
              </div>
            ))}
          </div>
        </CardComponent>

        {/* Plan mix */}
        <CardComponent title="Mix de Planos" subtitle="Assinaturas por plano" icon="tag">
          <ul className="space-y-4">
            {PLAN_MIX.map((src) => (
              <li key={src.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${src.bg}`}>
                    {src.label.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-heading">Plano {src.label}</p>
                    <p className="text-xs text-muted">{src.subs} assinaturas</p>
                  </div>
                </div>
                <span className={`text-xs font-semibold ${src.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'}`}>
                  {src.delta}
                </span>
              </li>
            ))}
          </ul>
        </CardComponent>
      </div>

      {/* Recent subscriptions table */}
      <CardComponent title="Assinaturas Recentes" subtitle="Últimas movimentações registradas" icon="refresh">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">Cliente</th>
                <th className="py-3 pr-4 font-medium">Plano</th>
                <th className="py-3 pr-4 font-medium">Valor/mês</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Data</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {RECENT_SUBS.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400">
                        {row.initials}
                      </span>
                      <span className="text-heading">{row.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4">{row.plan}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.amount}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-muted">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
