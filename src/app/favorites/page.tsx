'use client';

import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, HeartFilledIcon, LocationIcon, TrashIcon } from '@/components/ui/Icons';
import { vehicles, formatPrice, formatNumber } from '@/data/mockData';

export default function FavoritesPage() {
  const favoriteVehicles = vehicles.slice(0, 4);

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
              <Link href="/favorites" className="text-primary font-medium">Favoritos</Link>
              <Link href="/profile"><Button size="sm">Mi Perfil</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Mis Favoritos</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {favoriteVehicles.map(vehicle => (
            <div key={vehicle.id} className="vehicle-card">
              <div className="relative h-48 overflow-hidden">
                <Image src={vehicle.images[0]} alt={vehicle.title} fill className="object-cover vehicle-image transition-transform duration-300" />
                <button className="absolute top-3 right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-md hover:bg-red-600">
                  <HeartFilledIcon className="w-4 h-4 text-white" />
                </button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 mb-1 truncate">{vehicle.title}</h3>
                <div className="flex items-center gap-1 text-sm text-slate-500 mb-2">
                  <LocationIcon className="w-4 h-4" />
                  {vehicle.location}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                  <span>{vehicle.year}</span>
                  <span>•</span>
                  <span>{formatNumber(vehicle.mileage)} km</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-xl font-bold text-primary">{formatPrice(vehicle.price)}</div>
                  <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <TrashIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {favoriteVehicles.length === 0 && (
          <div className="text-center py-16">
            <HeartFilledIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
            <h2 className="text-xl font-semibold text-slate-900 mb-2">No tienes favoritos</h2>
            <p className="text-slate-500 mb-6">Guarda los vehículos que te interesen para verlos más tarde</p>
            <Link href="/vehicles"><Button>Explorar Vehículos</Button></Link>
          </div>
        )}
      </div>
    </div>
  );
}
