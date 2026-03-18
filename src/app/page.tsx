'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, SearchIcon, MenuIcon, XIcon, ArrowRightIcon, CheckCircleIcon, ShieldIcon, MessageIcon, UserIcon, HeartIcon, TrendingUpIcon, MotorcycleIcon, TruckIcon, LocationIcon } from '@/components/ui/Icons';
import { vehicles, stats, formatPrice, formatNumber } from '@/data/mockData';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const featuredVehicles = vehicles.filter(v => v.isFeatured).slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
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
              <Link href="/vehicles" className="text-slate-600 hover:text-primary transition-colors">Comprar</Link>
              <Link href="/sell" className="text-slate-600 hover:text-primary transition-colors">Vender</Link>
              <Link href="/favorites" className="text-slate-600 hover:text-primary transition-colors">Favoritos</Link>
              <Link href="/messages" className="text-slate-600 hover:text-primary transition-colors">Mensajes</Link>
              <Link href="/login"><Button variant="outline" size="sm">Entrar</Button></Link>
              <Link href="/sell"><Button size="sm">Publicar Anuncio</Button></Link>
            </div>
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            <Link href="/vehicles" className="block py-2 text-slate-600">Comprar</Link>
            <Link href="/sell" className="block py-2 text-slate-600">Vender</Link>
            <Link href="/favorites" className="block py-2 text-slate-600">Favoritos</Link>
            <Link href="/messages" className="block py-2 text-slate-600">Mensajes</Link>
            <Link href="/login"><Button variant="outline" className="w-full">Entrar</Button></Link>
            <Link href="/sell"><Button className="w-full">Publicar Anuncio</Button></Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&h=800&fit=crop" alt="Hero" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/50"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Compra y Vende <span className="text-secondary">Vehículos</span> en España
            </h1>
            <p className="text-lg text-slate-300 mb-8">
              La plataforma líder de compraventa de coches, motos y vehículos de ocasión. Miles de ofertas verificadas te esperan.
            </p>

            {/* Search Box */}
            <div className="bg-white rounded-2xl p-4 shadow-xl">
              <div className="grid md:grid-cols-4 gap-4">
                <select className="input-field">
                  <option value="">Tipo de vehículo</option>
                  <option value="coche">Coche</option>
                  <option value="moto">Moto</option>
                  <option value="furgoneta">Furgoneta</option>
                </select>
                <select className="input-field">
                  <option value="">Marca</option>
                  <option value="bmw">BMW</option>
                  <option value="audi">Audi</option>
                  <option value="mercedes">Mercedes-Benz</option>
                  <option value="volkswagen">Volkswagen</option>
                </select>
                <select className="input-field">
                  <option value="">Precio máximo</option>
                  <option value="10000">Hasta 10.000 €</option>
                  <option value="20000">Hasta 20.000 €</option>
                  <option value="30000">Hasta 30.000 €</option>
                  <option value="50000">Hasta 50.000 €</option>
                </select>
                <Link href="/vehicles">
                  <Button className="w-full h-full">
                    <SearchIcon className="w-5 h-5" />
                    Buscar
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{formatNumber(stats.totalVehicles)}</div>
              <div className="text-slate-500">Vehículos Disponibles</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{formatNumber(stats.totalUsers)}</div>
              <div className="text-slate-500">Usuarios Registrados</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{formatNumber(stats.soldThisMonth)}</div>
              <div className="text-slate-500">Vendidos Este Mes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1">{formatPrice(stats.averagePrice)}</div>
              <div className="text-slate-500">Precio Promedio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">
            Explora por <span className="gradient-text">Categoría</span>
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: CarIcon, label: 'Coches', count: 12453, color: 'bg-blue-500' },
              { icon: MotorcycleIcon, label: 'Motos', count: 2341, color: 'bg-orange-500' },
              { icon: TruckIcon, label: 'Furgonetas', count: 876, color: 'bg-emerald-500' },
              { icon: CarIcon, label: 'SUV / 4x4', count: 3245, color: 'bg-purple-500' },
            ].map((cat, i) => (
              <Link key={i} href="/vehicles" className="card p-6 text-center group">
                <div className={`w-16 h-16 ${cat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{cat.label}</h3>
                <p className="text-slate-500">{formatNumber(cat.count)} anuncios</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Vehículos <span className="gradient-text">Destacados</span>
            </h2>
            <Link href="/vehicles" className="text-primary font-medium hover:underline flex items-center gap-1">
              Ver todos <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVehicles.map(vehicle => (
              <Link key={vehicle.id} href={`/vehicles/${vehicle.id}`} className="vehicle-card">
                <div className="relative h-48 overflow-hidden">
                  <Image src={vehicle.images[0]} alt={vehicle.title} fill className="object-cover vehicle-image transition-transform duration-300" />
                  <div className="absolute top-3 left-3">
                    <span className="badge badge-secondary">Destacado</span>
                  </div>
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-slate-50">
                    <HeartIcon className="w-4 h-4 text-slate-400" />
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
                    <span>•</span>
                    <span>{vehicle.fuel}</span>
                  </div>
                  <div className="text-xl font-bold text-primary">{formatPrice(vehicle.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
            ¿Por qué <span className="gradient-text">AutoVenta</span>?
          </h2>
          <p className="text-slate-500 text-center max-w-2xl mx-auto mb-12">
            La plataforma más segura y eficiente para comprar y vender vehículos en España
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: ShieldIcon, title: 'Transacciones Seguras', desc: 'Pasarela de pagos integrada para transacciones protegidas entre compradores y vendedores.' },
              { icon: MessageIcon, title: 'Mensajería Directa', desc: 'Comunícate directamente con vendedores o compradores de forma segura y privada.' },
              { icon: CheckCircleIcon, title: 'Anuncios Verificados', desc: 'Todos los anuncios pasan por un proceso de verificación para garantizar su autenticidad.' },
            ].map((feature, i) => (
              <div key={i} className="card p-8 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            ¿Tienes un vehículo que vender?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Publica tu anuncio gratis y llega a miles de compradores potenciales
          </p>
          <Link href="/sell">
            <Button size="lg" className="bg-white text-primary hover:bg-slate-100">
              Publicar Anuncio Gratis
              <ArrowRightIcon className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center">
                  <CarIcon className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">AutoVenta</span>
              </div>
              <p className="text-slate-400 text-sm">La plataforma líder de compraventa de vehículos en España.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Comprar</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/vehicles" className="hover:text-white">Coches</Link></li>
                <li><Link href="/vehicles" className="hover:text-white">Motos</Link></li>
                <li><Link href="/vehicles" className="hover:text-white">Furgonetas</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Vender</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><Link href="/sell" className="hover:text-white">Publicar anuncio</Link></li>
                <li><Link href="/profile" className="hover:text-white">Mis anuncios</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white">Términos</a></li>
                <li><a href="#" className="hover:text-white">Privacidad</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>&copy; 2026 AutoVenta. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
