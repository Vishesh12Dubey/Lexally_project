'use client';

import { useState } from 'react';
import { Scale, Shield, Brain, Sparkles, Menu, Briefcase } from "lucide-react";
import Sidebar from '../components/Sidebar';

export default function Home() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-blue-500/30">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      {/* Navbar */}
      <nav className="border-b border-gray-200 px-8 py-4 flex justify-between items-center backdrop-blur-md sticky top-0 z-50 bg-white">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-gray-600 hover:text-gray-900 transition mr-4"
          >
            <Menu size={24} />
          </button>
          <div className="bg-black p-1 rounded-sm">
            <Briefcase className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase">LEXALLY</span>
        </div>
        <div className="flex gap-8 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-gray-900 transition">Product</a>
          <a href="#" className="hover:text-gray-900 transition">Security</a>
          <a href="#" className="bg-black text-white px-4 py-1.5 rounded-full hover:bg-gray-800 transition">Contact Us</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-4xl mx-auto text-center pt-32 pb-20 px-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gray-200 bg-gray-100 text-xs text-blue-600 mb-6">
          <Sparkles size={14} />
          <span>The future of legal intelligence</span>
        </div>
        <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8 text-gray-900">
          Empowering the world&apos;s best law firms.
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Lexally is a custom-built generative AI platform designed specifically for legal professionals to streamline research, analysis, and drafting.
        </p>
      </header>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-12 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Assistant */}
          <div className="group p-8 rounded-3xl border border-gray-200 bg-white hover:bg-gray-50 transition-all">
            <Brain className="w-10 h-10 text-blue-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">Assistant</h3>
            <p className="text-gray-600 leading-relaxed">
              Deep-reasoning AI that handles complex document analysis and legal drafting with domain expertise.
            </p>
          </div>

          {/* Vault */}
          <div className="group p-8 rounded-3xl border border-gray-200 bg-white hover:bg-gray-50 transition-all">
            <Shield className="w-10 h-10 text-emerald-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">Vault</h3>
            <p className="text-gray-600 leading-relaxed">
              Enterprise-grade security for your firm's sensitive documents with encrypted storage and intelligent retrieval.
            </p>
          </div>

          {/* Knowledge */}
          <div className="group p-8 rounded-3xl border border-gray-200 bg-white hover:bg-gray-50 transition-all">
            <Briefcase className="w-10 h-10 text-purple-500 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-semibold mb-3 text-gray-900">Knowledge</h3>
            <p className="text-gray-600 leading-relaxed">
              Real-time legal research and insights across global regulatory frameworks and tax laws.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
