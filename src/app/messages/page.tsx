'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { CarIcon, SearchIcon, MessageIcon, ArrowLeftIcon } from '@/components/ui/Icons';
import { messages, getRelativeTime } from '@/data/mockData';

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const selected = messages.find(m => m.id === selectedMessage);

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
              <Link href="/messages" className="text-primary font-medium">Mensajes</Link>
              <Link href="/profile"><Button size="sm">Mi Perfil</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">Mensajes</h1>

        <div className="card overflow-hidden">
          <div className="grid md:grid-cols-3 min-h-[600px]">
            {/* Message List */}
            <div className="border-r border-slate-200">
              <div className="p-4 border-b border-slate-200">
                <div className="relative">
                  <SearchIcon className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" placeholder="Buscar mensajes..." className="input-field pl-10" />
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    onClick={() => setSelectedMessage(msg.id)}
                    className={`p-4 cursor-pointer hover:bg-slate-50 ${selectedMessage === msg.id ? 'bg-primary/5 border-l-4 border-primary' : ''}`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium text-slate-900">{msg.senderName}</span>
                      <span className="text-xs text-slate-500">{getRelativeTime(msg.timestamp)}</span>
                    </div>
                    <div className="text-sm text-slate-500 truncate mb-1">{msg.vehicleTitle}</div>
                    <div className="text-sm text-slate-600 truncate">{msg.content}</div>
                    {!msg.isRead && <div className="w-2 h-2 bg-primary rounded-full mt-2" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Message Content */}
            <div className="md:col-span-2 flex flex-col">
              {selected ? (
                <>
                  <div className="p-4 border-b border-slate-200 bg-slate-50">
                    <div className="font-semibold text-slate-900">{selected.senderName}</div>
                    <div className="text-sm text-slate-500">{selected.vehicleTitle}</div>
                  </div>
                  <div className="flex-1 p-6">
                    <div className="bg-slate-100 rounded-2xl rounded-tl-sm p-4 max-w-md">
                      <p className="text-slate-800">{selected.content}</p>
                      <div className="text-xs text-slate-500 mt-2">{getRelativeTime(selected.timestamp)}</div>
                    </div>
                  </div>
                  <div className="p-4 border-t border-slate-200">
                    <div className="flex gap-2">
                      <input type="text" placeholder="Escribe tu mensaje..." className="input-field flex-1" />
                      <Button>Enviar</Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-slate-500">
                  <div className="text-center">
                    <MessageIcon className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                    <p>Selecciona una conversación</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
