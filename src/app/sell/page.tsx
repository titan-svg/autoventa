'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, CameraIcon, PlusIcon, ArrowRightIcon, CheckCircleIcon } from '@/components/ui/Icons';
import { brands, fuelTypes, provinces } from '@/data/mockData';

export default function SellPage() {
  const [step, setStep] = useState(1);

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
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Progress */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${step >= s ? 'bg-primary text-white' : 'bg-slate-200 text-slate-500'}`}>
                {step > s ? <CheckCircleIcon className="w-5 h-5" /> : s}
              </div>
              {s < 3 && <div className={`w-20 h-1 ${step > s ? 'bg-primary' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>

        <div className="card p-8">
          {step === 1 && (
            <>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Información del Vehículo</h1>
              <p className="text-slate-500 mb-8">Cuéntanos sobre tu vehículo</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Marca</label>
                  <select className="input-field">
                    <option value="">Seleccionar marca</option>
                    {brands.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Modelo</label>
                  <input type="text" placeholder="Ej: Serie 3" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Año</label>
                  <input type="number" placeholder="2022" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Kilometraje</label>
                  <input type="number" placeholder="50000" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Combustible</label>
                  <select className="input-field">
                    <option value="">Seleccionar</option>
                    {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Transmisión</label>
                  <select className="input-field">
                    <option value="">Seleccionar</option>
                    <option value="manual">Manual</option>
                    <option value="auto">Automático</option>
                  </select>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <Button onClick={() => setStep(2)}>
                  Siguiente
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Fotos y Descripción</h1>
              <p className="text-slate-500 mb-8">Añade fotos y describe tu vehículo</p>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Fotos</label>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="aspect-square border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
                      <CameraIcon className="w-8 h-8 text-slate-400 mb-2" />
                      <span className="text-sm text-slate-500">Añadir foto</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Descripción</label>
                <textarea rows={4} placeholder="Describe el estado, equipamiento, historial..." className="input-field" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">Precio</label>
                <input type="number" placeholder="25000" className="input-field" />
              </div>

              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>Atrás</Button>
                <Button onClick={() => setStep(3)}>
                  Siguiente
                  <ArrowRightIcon className="w-5 h-5" />
                </Button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="text-2xl font-bold text-slate-900 mb-2">Ubicación y Contacto</h1>
              <p className="text-slate-500 mb-8">¿Dónde pueden ver el vehículo?</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Provincia</label>
                  <select className="input-field">
                    <option value="">Seleccionar</option>
                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Ciudad</label>
                  <input type="text" placeholder="Madrid" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                  <input type="tel" placeholder="+34 612 345 678" className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input type="email" placeholder="tu@email.com" className="input-field" />
                </div>
              </div>

              <div className="mt-8 flex justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>Atrás</Button>
                <Link href="/profile">
                  <Button>
                    Publicar Anuncio
                    <CheckCircleIcon className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
