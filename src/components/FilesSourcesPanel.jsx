'use client';

import { useRef, useEffect, useState } from 'react';
import {
  Upload,
  Cloud,
  Folder,
  Book,
  ChevronRight,
  Globe,
  Building,
  Flag,
  Circle,
  ChevronDown,
} from 'lucide-react';

export default function FilesSourcesPanel({ isOpen, onClose, left = 0 }) {
  const cardRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (cardRef.current && !cardRef.current.contains(e.target)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    { icon: Upload, text: 'Upload files' },
    { icon: Cloud, text: 'Add from iManage', hasArrow: true },
    { icon: Folder, text: 'Add from Vault project', hasArrow: true },
    { icon: Book, text: 'Add from Knowledge base', hasArrow: true },
  ];

  const sources = [
    { icon: Circle, text: 'LexisNexis', color: 'text-red-500' },
    { icon: Globe, text: 'Web search' },
    { icon: Building, text: 'EDGAR' },
    { icon: Flag, text: 'Australia' },
    { icon: Flag, text: 'Austria' },
    { icon: Flag, text: 'Belgium' },
  ];

  return (
    <div
      ref={cardRef}
      className="absolute top-full mt-2 z-50 w-[380px] bg-white rounded-xl shadow-lg border overflow-hidden"
      style={{ left: `${left}px` }}
    >
      {/* Actions */}
      <div className="p-6 space-y-3">
        {actions.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center gap-3">
              <item.icon size={20} className="text-gray-600" />
              <span className="text-gray-900 font-medium">{item.text}</span>
            </div>
            {item.hasArrow && (
              <ChevronRight size={16} className="text-gray-400 group-hover:text-gray-600" />
            )}
          </button>
        ))}
      </div>

      <div className="border-t border-gray-200" />

      {/* Sources */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Sources
        </h3>

        <div className="space-y-3 max-h-48 overflow-y-auto">
          {sources
            .slice(0, isExpanded ? sources.length : 3)
            .map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <item.icon
                  size={20}
                  className={`text-gray-600 ${item.color || ''}`}
                />
                <span className="text-gray-900">{item.text}</span>
              </button>
            ))}
        </div>

        {sources.length > 3 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-2 mt-4 p-2 text-gray-600 hover:text-gray-900"
          >
            <ChevronDown
              size={16}
              className={`transition-transform ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
            <span className="text-sm">
              {isExpanded ? 'Show less' : 'Show more'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
