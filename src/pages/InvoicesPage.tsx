import { useMemo, useState } from 'react'
import { usePageTitle } from '@/hooks/usePageTitle'
import CardComponent from '@/components/ui/CardComponent'
import IconBase from '@/components/ui/IconBase'

const ROWS = [
  { id: '1', number: 'FAT-2026-001', customer: 'Marina Costa', plan: 'Pro', amount: '299,00', due: '01/07/2026', status: 'Paga', issued: '01/06/2026' },
  { id: '2', number: 'FAT-2026-002', customer: 'Lucas Pereira', plan: 'Start', amount: '79,00', due: '15/07/2026', status: 'Pendente', issued: '15/06/2026' },
  { id: '3', number: 'FAT-2026-003', customer: 'Aline Souza', plan: 'Pro', amount: '299,00', due: '10/07/2026', status: 'Paga', issued: '10/06/2026' },
  { id: '4', number: 'FAT-2026-004', customer: 'Rafael Lima', plan: 'Enterprise', amount: '1.290,00', due: '05/06/2026', status: 'Vencida', issued: '05/05/2026' },
  { id: '5', number: 'FAT-2026-005', customer: 'Bianca Rocha', plan: 'Business', amount: '590,00', due: '20/07/2026', status: 'Pendente', issued: '20/06/2026' },
  { id: '6', number: 'FAT-2026-006', customer: 'Pedro Alves', plan: 'Start', amount: '79,00', due: '01/07/2026', status: 'Paga', issued: '01/06/2026' },
  { id: '7', number: 'FAT-2026-007', customer: 'Carla Mendes', plan: 'Pro', amount: '299,00', due: '18/07/2026', status: 'Pendente', issued: '18/06/2026' },
  { id: '8', number: 'FAT-2026-008', customer: 'Thiago Ramos', plan: 'Enterprise', amount: '1.290,00', due: '10/07/2026', status: 'Paga', issued: '10/06/2026' },
  { id: '9', number: 'FAT-2026-009', customer: 'Juliana Neves', plan: 'Start', amount: '79,00', due: '25/07/2026', status: 'Pendente', issued: '25/06/2026' },
  { id: '10', number: 'FAT-2026-010', customer: 'Fernanda Lima', plan: 'Business', amount: '590,00', due: '05/06/2026', status: 'Vencida', issued: '05/05/2026' },
  { id: '11', number: 'FAT-2026-011', customer: 'Carlos Dias', plan: 'Pro', amount: '299,00', due: '12/07/2026', status: 'Pendente', issued: '12/06/2026' },
  { id: '12', number: 'FAT-2026-012', customer: 'Renata Farias', plan: 'Business', amount: '590,00', due: '30/06/2026', status: 'Paga', issued: '30/05/2026' },
]

function statusClass(status: string) {
  if (status === 'Paga') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Pendente') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}

export default function InvoicesPage() {
  usePageTitle('Faturas')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const filtered = useMemo(
    () =>
      ROWS.filter((r) => {
        if (search && !r.customer.toLowerCase().includes(search.toLowerCase()) && !r.number.toLowerCase().includes(search.toLowerCase())) return false
        if (statusFilter && r.status !== statusFilter) return false
        return true
      }),
    [search, statusFilter]
  )

  const allSelected = filtered.length > 0 && filtered.every((r) => selected.includes(r.id))

  function toggleAll() {
    if (allSelected) setSelected([])
    else setSelected(filtered.map((r) => r.id))
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]))
  }

  const pendingCount = ROWS.filter((r) => r.status === 'Pendente' || r.status === 'Vencida').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-title-sm font-bold text-heading">Faturas</h1>
          <p className="mt-1 text-sm text-muted">
            Histórico de cobrança — {pendingCount} faturas aguardam pagamento.
          </p>
        </div>
        <button className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" size={16} /> Emitir fatura
        </button>
      </div>

      <CardComponent
        title="Todas as Faturas"
        subtitle="Filtre por status ou pesquise por número/cliente"
        icon="dollar"
        toolbar={
          <div className="flex items-center gap-2">
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <IconBase name="search" size={16} />
              </span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Número ou cliente..."
                className="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="surface-card h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring"
            >
              <option value="">Todos</option>
              <option value="Paga">Paga</option>
              <option value="Pendente">Pendente</option>
              <option value="Vencida">Vencida</option>
            </select>
          </div>
        }
        footer={
          <div className="flex items-center justify-between text-xs text-muted">
            <span>
              Mostrando {filtered.length} de {ROWS.length} faturas
            </span>
            <div className="flex items-center gap-1">
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">
                Anterior
              </button>
              <button className="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
              <button className="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">
                Próximo
              </button>
            </div>
          </div>
        }
      >
        {selected.length > 0 && (
          <div className="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
            <span className="font-medium text-brand-700 dark:text-brand-400">
              {selected.length} {selected.length === 1 ? 'fatura selecionada' : 'faturas selecionadas'}
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">
                Exportar PDF
              </button>
              <button className="rounded-md border border-warning-300 bg-white px-2.5 py-1 text-xs font-medium text-warning-700 hover:bg-warning-50 dark:border-warning-500/40 dark:bg-transparent dark:text-warning-400 dark:hover:bg-warning-500/10">
                Reenviar cobr.
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-themed text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="w-12 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                    className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                  />
                </th>
                <th className="py-3 pr-4 font-medium">Número</th>
                <th className="py-3 pr-4 font-medium">Cliente</th>
                <th className="py-3 pr-4 font-medium">Plano</th>
                <th className="py-3 pr-4 font-medium">Valor</th>
                <th className="py-3 pr-4 font-medium">Emissão</th>
                <th className="py-3 pr-4 font-medium">Vencimento</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 text-right font-medium">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-themed">
              {filtered.map((row) => (
                <tr key={row.id} className="text-body">
                  <td className="py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(row.id)}
                      onChange={() => toggleRow(row.id)}
                      className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800"
                    />
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-brand-600 dark:text-brand-400">{row.number}</td>
                  <td className="py-3 pr-4 font-medium text-heading">{row.customer}</td>
                  <td className="py-3 pr-4">{row.plan}</td>
                  <td className="py-3 pr-4 font-medium text-heading">R$ {row.amount}</td>
                  <td className="py-3 pr-4 text-muted">{row.issued}</td>
                  <td className="py-3 pr-4 text-muted">{row.due}</td>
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
                  <td colSpan={9} className="py-8 text-center text-sm text-muted">
                    Nenhuma fatura encontrada.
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
