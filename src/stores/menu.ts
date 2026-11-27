export interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  badge?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Menu',
    items: [
      { label: 'Dashboard', icon: 'dashboard', href: '/dashboard' },
    ],
  },
  {
    title: 'Assinaturas',
    items: [
      { label: 'Assinaturas', icon: 'refresh', href: '/subscriptions' },
      { label: 'Clientes', icon: 'users', href: '/customers' },
      { label: 'Planos', icon: 'tag', href: '/plans' },
      { label: 'Faturas', icon: 'dollar', href: '/invoices', badge: '38' },
    ],
  },
  {
    title: 'Conta',
    items: [
      { label: 'Perfil', icon: 'user', href: '/profile' },
      { label: 'Configurações', icon: 'settings', href: '/settings' },
    ],
  },
]
