'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, SearchIcon, FilterIcon, HeartIcon, LocationIcon, GridIcon, ListIcon, MenuIcon, XIcon } from '@/components/ui/Icons';
import { vehicles, brands, provinces, fuelTypes, formatPrice, formatNumber } from '@/data/mockData';

export default function VehiclesPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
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
              <Link href="/vehicles" className="text-primary font-medium">Comprar</Link>
              <Link href="/sell" className="text-slate-600 hover:text-primary">Vender</Link>
              <Link href="/favorites" className="text-slate-600 hover:text-primary">Favoritos</Link>
              <Link href="/messages" className="text-slate-600 hover:text-primary">Mensajes</Link>
              <Link href="/login"><Button variant="outline" size="sm">Entrar</Button></Link>
            </div>
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="card p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Buscar por marca, modelo..." className="input-field pl-10" />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowFilters(!showFilters)} className="btn btn-outline flex items-center gap-2">
                <FilterIcon className="w-5 h-5" />
                Filtros
              </button>
              <div className="hidden md:flex border rounded-xl overflow-hidden">
                <button onClick={() => setViewMode('grid')} className={`p-3 ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-white'}`}>
                  <GridIcon className="w-5 h-5" />
                </button>
                <button onClick={() => setViewMode('list')} className={`p-3 ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-white'}`}>
                  <ListIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {showFilters && (
            <div className="grid md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
              <select className="input-field">
                <option value="">Marca</option>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
              <select className="input-field">
                <option value="">Combustible</option>
                {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
              <select className="input-field">
                <option value="">Provincia</option>
                {provinces.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <select className="input-field">
                <option value="">Precio máximo</option>
                <option value="10000">Hasta 10.000 €</option>
                <option value="20000">Hasta 20.000 €</option>
                <option value="30000">Hasta 30.000 €</option>
                <option value="50000">Hasta 50.000 €</option>
              </select>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-slate-600"><span className="font-semibold text-slate-900">{vehicles.length}</span> vehículos encontrados</p>
          <select className="input-field w-auto">
            <option>Más recientes</option>
            <option>Precio: menor a mayor</option>
            <option>Precio: mayor a menor</option>
            <option>Kilometraje: menor a mayor</option>
          </select>
        </div>

        {/* Vehicle Grid */}
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
          {vehicles.map(vehicle => (
            <Link key={vehicle.id} href={`/vehicles/${vehicle.id}`} className={viewMode === 'grid' ? 'vehicle-card' : 'card flex overflow-hidden'}>
              <div className={viewMode === 'grid' ? 'relative h-48 overflow-hidden' : 'relative w-64 h-48 flex-shrink-0 overflow-hidden'}>
                <Image src={vehicle.images[0]} alt={vehicle.title} fill className="object-cover vehicle-image transition-transform duration-300" />
                {vehicle.isFeatured && (
                  <div className="absolute top-3 left-3">
                    <span className="badge badge-secondary">Destacado</span>
                  </div>
                )}
                <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-slate-50">
                  <HeartIcon className="w-4 h-4 text-slate-400" />
                </button>
              </div>
              <div className="p-4 flex-1">
                <h3 className="font-semibold text-slate-900 mb-1">{vehicle.title}</h3>
                <div className="flex items-center gap-1 text-sm text-slate-500 mb-2">
                  <LocationIcon className="w-4 h-4" />
                  {vehicle.location}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500 mb-3">
                  <span>{vehicle.year}</span>
                  <span>•</span>
                  <span>{formatNumber(vehicle.mileage)} km</span>
                  <span>•</span>
                  <span>{vehicle.fuel}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-xl font-bold text-primary">{formatPrice(vehicle.price)}</div>
                  {viewMode === 'list' && <Button size="sm">Ver detalles</Button>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
