'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, ArrowLeftIcon, HeartIcon, ShareIcon, LocationIcon, CalendarIcon, SpeedometerIcon, FuelIcon, GearIcon, PowerIcon, PhoneIcon, MessageIcon, CheckIcon, UserIcon } from '@/components/ui/Icons';
import { vehicles, formatPrice, formatNumber, formatDate } from '@/data/mockData';

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const vehicle = vehicles.find(v => v.id === params.id) || vehicles[0];
  const [currentImage, setCurrentImage] = useState(0);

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
              <Link href="/vehicles" className="text-slate-600 hover:text-primary">Comprar</Link>
              <Link href="/sell" className="text-slate-600 hover:text-primary">Vender</Link>
              <Link href="/login"><Button variant="outline" size="sm">Entrar</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/vehicles" className="inline-flex items-center gap-2 text-slate-600 hover:text-primary mb-6">
          <ArrowLeftIcon className="w-5 h-5" />
          Volver a resultados
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="card overflow-hidden">
              <div className="relative h-96">
                <Image src={vehicle.images[currentImage]} alt={vehicle.title} fill className="object-cover" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-slate-50">
                    <HeartIcon className="w-5 h-5 text-slate-600" />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-slate-50">
                    <ShareIcon className="w-5 h-5 text-slate-600" />
                  </button>
                </div>
              </div>
            </div>

            {/* Title & Price */}
            <div className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 mb-2">{vehicle.title}</h1>
                  <div className="flex items-center gap-2 text-slate-500">
                    <LocationIcon className="w-4 h-4" />
                    {vehicle.location}, {vehicle.province}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary">{formatPrice(vehicle.price)}</div>
                  <div className="text-sm text-slate-500">IVA incluido</div>
                </div>
              </div>
            </div>

            {/* Specs */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Características</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: CalendarIcon, label: 'Año', value: vehicle.year },
                  { icon: SpeedometerIcon, label: 'Kilometraje', value: `${formatNumber(vehicle.mileage)} km` },
                  { icon: FuelIcon, label: 'Combustible', value: vehicle.fuel },
                  { icon: GearIcon, label: 'Transmisión', value: vehicle.transmission },
                  { icon: PowerIcon, label: 'Potencia', value: `${vehicle.power} CV` },
                  { icon: CarIcon, label: 'Puertas', value: vehicle.doors },
                ].map((spec, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                    <spec.icon className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-xs text-slate-500">{spec.label}</div>
                      <div className="font-medium text-slate-900">{spec.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Descripción</h2>
              <p className="text-slate-600 leading-relaxed">{vehicle.description}</p>
            </div>

            {/* Features */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">Equipamiento</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {vehicle.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-slate-600">
                    <CheckIcon className="w-4 h-4 text-primary" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Seller Card */}
            <div className="card p-6 sticky top-24">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center">
                  <UserIcon className="w-7 h-7 text-slate-500" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{vehicle.sellerName}</div>
                  <div className="text-sm text-slate-500">Particular verificado</div>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full">
                  <PhoneIcon className="w-5 h-5" />
                  Ver teléfono
                </Button>
                <Link href="/messages">
                  <Button variant="outline" className="w-full">
                    <MessageIcon className="w-5 h-5" />
                    Enviar mensaje
                  </Button>
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t text-sm text-slate-500">
                <p>Publicado: {formatDate(vehicle.createdAt)}</p>
                <p>{formatNumber(vehicle.views)} visualizaciones</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
