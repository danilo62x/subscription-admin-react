import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: '1', name: 'Start', price: '79,00', cycle: 'Mensal', subs: '610', mrr: '48.190,00', trial: '7 dias', status: 'Ativo', features: '5 usuários · 10 GB · Suporte e-mail' },
  { id: '2', name: 'Pro', price: '299,00', cycle: 'Mensal', subs: '498', mrr: '148.902,00', trial: '14 dias', status: 'Ativo', features: '25 usuários · 100 GB · Suporte chat' },
  { id: '3', name: 'Business', price: '590,00', cycle: 'Mensal', subs: '141', mrr: '83.190,00', trial: '14 dias', status: 'Ativo', features: '100 usuários · 500 GB · Suporte prioritário' },
  { id: '4', name: 'Enterprise', price: '1.290,00', cycle: 'Mensal', subs: '35', mrr: '45.150,00', trial: '30 dias', status: 'Ativo', features: 'Ilimitado · 2 TB · SLA dedicado' },
  { id: '5', name: 'Start Anual', price: '759,00', cycle: 'Anual', subs: '218', mrr: '13.801,50', trial: '7 dias', status: 'Ativo', features: '5 usuários · 10 GB · Suporte e-mail' },
  { id: '6', name: 'Pro Anual', price: '2.868,00', cycle: 'Anual', subs: '97', mrr: '23.219,00', trial: '14 dias', status: 'Ativo', features: '25 usuários · 100 GB · Suporte chat' },
  { id: '7', name: 'Legacy Basic', price: '49,00', cycle: 'Mensal', subs: '12', mrr: '588,00', trial: '—', status: 'Descontinuado', features: '3 usuários · 5 GB · Sem suporte' },
]

function statusClass(status: string) {
  if (status === 'Ativo') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  return 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
}

export default function PlansPage() {
  usePageTitle('Planos')
  const [search, setSearch] = useState('')
  const [cycleFilter, setCycleFilter] = useState('')

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false
        if (cycleFilter && r.cycle !== cycleFilter) return false
        return true
      }),
    [search, cycleFilter]
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Planos</h1>
          <p className="mt-1 text-sm text-muted">Catálogo de planos de assinatura com preços e features.</p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Novo plano
        </button>
      </div>

      <CardComponent
        title="Catálogo de Planos"
        subtitle="Filtre por ciclo de cobrança"
        icon="tag"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar plano..."
                className="h-9 w-44 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={cycleFilter}
              onChange={(e) => setCycleFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Mensal">Mensal</option>
              <option value="Anual">Anual</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>
              Mostrando {filtered.length} de {ROWS.length} planos
            </span>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="py-3 pr-4 font-medium">#</th>
                <th className="py-3 pr-4 font-medium">Nome</th>
                <th className="py-3 pr-4 font-medium">Preço</th>
                <th className="py-3 pr-4 font-medium">Ciclo</th>
                <th className="py-3 pr-4 font-medium">Trial</th>
                <th className="py-3 pr-4 font-medium">Assinaturas</th>
                <th className="py-3 pr-4 font-medium">MRR equiv.</th>
                <th className="py-3 pr-4 font-medium">Features</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3 pr-4 font-mono text-xs text-muted">#{row.id.padStart(3, '0')}</td>
                  <td className="py-3 pr-4 font-semibold text-heading">{row.name}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.price}</td>
                  <td className="py-3 pr-4">{row.cycle}</td>
                  <td className="py-3 pr-4">{row.trial}</td>
                  <td className="py-3 pr-4">{row.subs}</td>
                  <td className="py-3 pr-4">R$ {row.mrr}</td>
                  <td className="py-3 pr-4 max-w-xs truncate text-muted" title={row.features}>{row.features}</td>
                  <td className="py-3 pr-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusClass(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="eye" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800">
                        <IconBase name="edit" size={16} />
                      </button>
                      <button className="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15">
                        <IconBase name="trash" size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-sm text-muted">
                    Nenhum plano encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardComponent>
    </div>
  )
}
