'use client';

import { useState, useMemo } from 'react';
import { Scale, Menu, User, FolderOpen, Search, Database } from 'lucide-react';
import Sidebar from '../../components/Sidebar';
import ProjectCard from '../../components/ProjectCard';

// Dummy data
const projects = [
  { id: 1, name: 'M&A (US)', fileCount: 245, type: 'Vault' },
  { id: 2, name: 'Cross-Border Tax Strategies', fileCount: 189, type: 'Knowledge base' },
  { id: 3, name: 'Avenor AI - Series B Financing', fileCount: 156, type: 'Vault' },
  { id: 4, name: 'Amend v Delta IP Litigation', fileCount: 312, type: 'Shared' },
  { id: 5, name: 'Northbridge Holdings', fileCount: 98, type: 'Vault' },
  { id: 6, name: 'Commercial Contracts', fileCount: 267, type: 'Knowledge base' },
];

export default function Vault() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All projects');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter(project =>
      project.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleProjectClick = (project) => {
    alert(`Clicked on ${project.name}`);
  };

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

        {/* Page Header */}
        <section className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vault</h1>
          <p className="text-lg text-gray-600">Upload, store, and analyze thousands of documents</p>
        </section>

        {/* Top Action Cards */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
              <FolderOpen className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Create project</h3>
              <p className="text-gray-600">Upload a new collection of files or folders</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
              <Database className="w-8 h-8 text-green-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Create knowledge base</h3>
              <p className="text-gray-600">Distribute a repository of files to your organization</p>
            </div>
          </div>
        </section>

        {/* Tabs Section */}
        <section className="mb-6">
          <div className="flex gap-8 border-b border-gray-200">
            {['All projects', 'Your projects', 'Shared with you'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 px-1 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {/* Search Bar */}
        <section className="mb-8 flex justify-end">
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </section>

        {/* Projects Grid */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => handleProjectClick(project)}
              />
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
