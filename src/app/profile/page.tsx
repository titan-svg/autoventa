'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, UserIcon, SettingsIcon, HeartIcon, MessageIcon, PlusIcon, StarIcon, CheckCircleIcon, LocationIcon, EditIcon } from '@/components/ui/Icons';
import { currentUser, vehicles, formatPrice, formatNumber, formatDate } from '@/data/mockData';

export default function ProfilePage() {
  const userVehicles = vehicles.slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                <CarIcon className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Auto</span>
                <span className="text-secondary">Venta</span>
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <Link href="/vehicles" className="text-slate-600 hover:text-primary">Comprar</Link>
              <Link href="/sell" className="text-slate-600 hover:text-primary">Vender</Link>
              <Link href="/messages" className="text-slate-600 hover:text-primary">Mensajes</Link>
              <Link href="/profile" className="text-primary font-medium">Mi Perfil</Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="card p-6 text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <Image src={currentUser.avatar} alt={currentUser.name} fill className="object-cover rounded-full" />
                {currentUser.verified && (
                  <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <CheckCircleIcon className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-1">{currentUser.name}</h2>
              <div className="flex items-center justify-center gap-1 text-slate-500 text-sm mb-4">
                <LocationIcon className="w-4 h-4" />
                {currentUser.location}
              </div>
              <div className="flex items-center justify-center gap-1 text-amber-500 mb-4">
                <StarIcon className="w-5 h-5" />
                <span className="font-semibold">{currentUser.rating}</span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <EditIcon className="w-4 h-4" />
                Editar Perfil
              </Button>
            </div>

            <div className="card p-4 space-y-2">
              <Link href="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium">
                <UserIcon className="w-5 h-5" />
                Mi Perfil
              </Link>
              <Link href="/sell" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50">
                <PlusIcon className="w-5 h-5" />
                Publicar Anuncio
              </Link>
              <Link href="/favorites" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50">
                <HeartIcon className="w-5 h-5" />
                Favoritos
              </Link>
              <Link href="/messages" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50">
                <MessageIcon className="w-5 h-5" />
                Mensajes
              </Link>
              <Link href="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50">
                <SettingsIcon className="w-5 h-5" />
                Cerrar Sesión
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="card p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">{currentUser.vehiclesCount}</div>
                <div className="text-slate-500 text-sm">Anuncios Activos</div>
              </div>
              <div className="card p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">12</div>
                <div className="text-slate-500 text-sm">Vendidos</div>
              </div>
              <div className="card p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-1">89</div>
                <div className="text-slate-500 text-sm">Visualizaciones</div>
              </div>
            </div>

            {/* My Vehicles */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-slate-900">Mis Anuncios</h2>
                <Link href="/sell">
                  <Button size="sm">
                    <PlusIcon className="w-4 h-4" />
                    Nuevo Anuncio
                  </Button>
                </Link>
              </div>

              <div className="space-y-4">
                {userVehicles.map(vehicle => (
                  <div key={vehicle.id} className="flex gap-4 p-4 bg-slate-50 rounded-xl">
                    <div className="relative w-32 h-24 flex-shrink-0">
                      <Image src={vehicle.images[0]} alt={vehicle.title} fill className="object-cover rounded-lg" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1">{vehicle.title}</h3>
                      <div className="text-sm text-slate-500 mb-2">{vehicle.year} • {formatNumber(vehicle.mileage)} km</div>
                      <div className="text-lg font-bold text-primary">{formatPrice(vehicle.price)}</div>
                    </div>
                    <div className="text-right">
                      <span className="badge badge-success mb-2">Activo</span>
                      <div className="text-sm text-slate-500">{vehicle.views} visitas</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
