import { Folder, MoreVertical } from 'lucide-react';

export default function ProjectCard({ project, onClick }) {
  const getTypeColor = (type) => {
    switch (type) {
      case 'Vault':
        return 'text-blue-600 bg-blue-100';
      case 'Shared':
        return 'text-green-600 bg-green-100';
      case 'Knowledge base':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
    >
      <div className="flex items-start justify-between mb-4">
        <Folder className="w-8 h-8 text-gray-400" />
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical size={16} />
        </button>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
        {project.name}
      </h3>
      <p className="text-sm text-gray-600 mb-3">
        {project.fileCount} files
      </p>
      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(project.type)}`}>
        {project.type}
      </span>
    </div>
  );
}
