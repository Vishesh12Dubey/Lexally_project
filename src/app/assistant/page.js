'use client';

import { useState, useRef, useEffect } from 'react';
import { Scale, Menu, User, Plus, Pencil, Upload, Cloud, Folder, Book, ChevronRight, Globe, Building, Flag, Circle, ChevronDown } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import TabsWithDropdown from '../../components/TabsWithDropdown';
import FilesSourcesCard from '../../components/FilesSourcesCard';

export default function Assistant() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [isFilesSourcesCardOpen, setIsFilesSourcesCardOpen] = useState(false);
  const filesButtonRef = useRef(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-gray-600 hover:text-gray-900 transition"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">LEXALLY</h1>
        </div>
        <button className="text-gray-600 hover:text-gray-900 transition">
          <User size={24} />
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        {/* Frames Section */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-gray-600 mb-6">Frames</h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <p className="text-gray-700 mb-6">Choose project</p>
            <div className="mb-6">
              <input
                type="text"
                placeholder="Enter project name..."
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Tabs */}
            <TabsWithDropdown />

            {/* Buttons */}
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <button
                  onClick={() => alert('Web search added')}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Web search +
                </button>
                <button
                  onClick={() => alert('SEC ONLINE added')}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  SEC ONLINE +
                </button>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={() => alert('Deep research initiated')}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Deep research
                </button>
                <button
                  onClick={() => alert('Asking Harvey...')}
                  className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                >
                  Ask Harvey
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* General Work Section */}
        <section className="mb-12">
          <h2 className="text-lg font-semibold text-gray-600 mb-6">For General work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              onClick={() => alert('Translation tool opened')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Translate into another language</h3>
              <p className="text-gray-600 text-sm mb-4">Convert documents to different languages</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
            <div
              onClick={() => alert('Proofreading tool opened')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Proofread for spelling and grammar</h3>
              <p className="text-gray-600 text-sm mb-4">Check and correct text errors</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
            <div
              onClick={() => alert('Client alert drafting started')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Draft a client alert</h3>
              <p className="text-gray-600 text-sm mb-4">Create professional client notifications</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
            <div
              onClick={() => alert('Timeline extraction started')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Extract timeline of key events</h3>
              <p className="text-gray-600 text-sm mb-4">Identify and organize important dates</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
          </div>
        </section>

        {/* Transactional Work Section */}
        <section>
          <h2 className="text-lg font-semibold text-gray-600 mb-6">For Transactional work</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              onClick={() => alert('Summarizing material changes')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Summarize material changes</h3>
              <p className="text-gray-600 text-sm mb-4">Highlight key modifications</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
            <div
              onClick={() => alert('Drafting Item 1.01 disclosure')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Draft Item 1.01 disclosure</h3>
              <p className="text-gray-600 text-sm mb-4">Prepare regulatory disclosures</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
            <div
              onClick={() => alert('Drafting interim operating covenants memo')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Draft interim operating covenants memo</h3>
              <p className="text-gray-600 text-sm mb-4">Create operational guidelines</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
            <div
              onClick={() => alert('Generating post-closing timeline')}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            >
              <h3 className="font-semibold text-gray-900 mb-2">Generate post-closing timeline</h3>
              <p className="text-gray-600 text-sm mb-4">Outline post-transaction steps</p>
              <div className="text-xs text-gray-500">Draft / Output</div>
            </div>
          </div>
        </section>

      </main>

      {/* Files & Sources Card */}
      <FilesSourcesCard
        isOpen={isFilesSourcesCardOpen}
        onClose={() => setIsFilesSourcesCardOpen(false)}
        buttonRef={filesButtonRef}
      />
    </div>
  );
}
