'use client';

import Link from 'next/link';
import { Brain, Shield, Sparkles, Settings, X } from 'lucide-react';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}
      {/* Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full w-64 bg-[#111] border-r border-white/10 z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4">
          <button
            onClick={onClose}
            className="text-white hover:text-gray-400 transition"
          >
            <X size={24} />
          </button>
        </div>
        <nav className="px-4">
          <ul className="space-y-4">
            <li>
              <Link
                href="/assistant"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition p-2 rounded-lg hover:bg-white/10"
                onClick={onClose}
              >
                <Brain size={20} />
                Assistant
              </Link>
            </li>
            <li>
              <Link
                href="/vault"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition p-2 rounded-lg hover:bg-white/10"
                onClick={onClose}
              >
                <Shield size={20} />
                Vault
              </Link>
            </li>
            <li>
              <Link
                href="/workflows"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition p-2 rounded-lg hover:bg-white/10"
                onClick={onClose}
              >
                <Sparkles size={20} />
                Workflows
              </Link>
            </li>
            <li>
              <Link
                href="/settings"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition p-2 rounded-lg hover:bg-white/10"
                onClick={onClose}
              >
                <Settings size={20} />
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
