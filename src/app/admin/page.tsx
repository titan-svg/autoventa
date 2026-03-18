'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, UsersIcon, ChartIcon, SettingsIcon, MessageIcon, CheckCircleIcon, TrendingUpIcon } from '@/components/ui/Icons';
import { stats, vehicles, formatPrice, formatNumber } from '@/data/mockData';

export default function AdminPage() {
  const recentVehicles = vehicles.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white fixed h-full">
        <div className="p-6 border-b border-slate-800">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
              <CarIcon className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">AutoVenta</span>
          </Link>
        </div>
        <nav className="p-4 space-y-2">
          {[
            { icon: ChartIcon, label: 'Dashboard', active: true },
            { icon: CarIcon, label: 'Vehículos' },
            { icon: UsersIcon, label: 'Usuarios' },
            { icon: MessageIcon, label: 'Mensajes' },
            { icon: SettingsIcon, label: 'Configuración' },
          ].map((item, i) => (
            <a key={i} href="#" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${item.active ? 'bg-primary text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
              <item.icon className="w-5 h-5" />
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-64">
        <header className="bg-white shadow-sm px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <Button size="sm">
              <CarIcon className="w-4 h-4" />
              Nuevo Vehículo
            </Button>
          </div>
        </header>

        <main className="p-8">
          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Total Vehículos', value: formatNumber(stats.totalVehicles), icon: CarIcon, color: 'bg-blue-500' },
              { label: 'Usuarios', value: formatNumber(stats.totalUsers), icon: UsersIcon, color: 'bg-emerald-500' },
              { label: 'Vendidos (Mes)', value: formatNumber(stats.soldThisMonth), icon: TrendingUpIcon, color: 'bg-orange-500' },
              { label: 'Precio Promedio', value: formatPrice(stats.averagePrice), icon: ChartIcon, color: 'bg-purple-500' },
            ].map((stat, i) => (
              <div key={i} className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-emerald-500 text-sm font-medium">+12%</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Recent Vehicles */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-slate-900">Vehículos Recientes</h2>
              <Button variant="outline" size="sm">Ver todos</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Vehículo</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Vendedor</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Precio</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Estado</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-500">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {recentVehicles.map(v => (
                    <tr key={v.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-4 px-4">
                        <div className="font-medium text-slate-900">{v.title}</div>
                        <div className="text-sm text-slate-500">{v.year} • {formatNumber(v.mileage)} km</div>
                      </td>
                      <td className="py-4 px-4 text-slate-600">{v.sellerName}</td>
                      <td className="py-4 px-4 font-medium text-slate-900">{formatPrice(v.price)}</td>
                      <td className="py-4 px-4">
                        <span className="badge badge-success">Activo</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">Editar</Button>
                          <Button variant="ghost" size="sm">
                            <CheckCircleIcon className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
