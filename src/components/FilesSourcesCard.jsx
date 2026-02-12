'use client';

import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Upload, Cloud, Folder, Book, ChevronRight, Globe, Building, Flag, Circle, ChevronDown } from 'lucide-react';

export default function FilesSourcesCard({ isOpen, onClose, buttonRef }) {
  const cardRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isPositioned, setIsPositioned] = useState(false);

  useLayoutEffect(() => {
    if (isOpen && buttonRef?.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom + 8, // 8px below the button
        left: rect.left + rect.width / 2 - 200, // center under the button
      });
      setIsPositioned(true);
    } else {
      setIsPositioned(false);
    }
  }, [isOpen, buttonRef]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !isPositioned) return null;

  const actions = [
    { icon: Upload, text: 'Upload files', action: () => alert('Upload files clicked') },
    { icon: Cloud, text: 'Add from iManage', action: () => alert('Add from iManage clicked'), hasArrow: true },
    { icon: Folder, text: 'Add from Vault project', action: () => alert('Add from Vault project clicked'), hasArrow: true },
    { icon: Book, text: 'Add from Knowledge base', action: () => alert('Add from Knowledge base clicked'), hasArrow: true },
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
    <div className="fixed inset-0 bg-black/50 z-50 relative">
      <div
        ref={cardRef}
        className="absolute bg-white rounded-xl shadow-lg w-[400px] max-h-[80vh] overflow-hidden transform transition-all duration-300 scale-100 opacity-100"
        style={{ top: position.top, left: position.left }}
      >
        {/* Top Section - Actions */}
        <div className="p-6">
          <div className="space-y-3">
            {actions.map((item, index) => (
              <button
                key={index}
                onClick={item.action}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} className="text-gray-600" />
                  <span className="text-gray-900 font-medium">{item.text}</span>
                </div>
                {item.hasArrow && (
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Sources Section */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sources</h3>
          <div className="space-y-3 max-h-48 overflow-y-auto">
            {sources.slice(0, isExpanded ? sources.length : 3).map((item, index) => (
              <button
                key={index}
                onClick={() => alert(`${item.text} clicked`)}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <item.icon size={20} className={`text-gray-600 ${item.color || ''}`} />
                <span className="text-gray-900">{item.text}</span>
              </button>
            ))}
          </div>

          {/* Expandable Arrow */}
          {sources.length > 3 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full flex items-center justify-center gap-2 mt-4 p-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ChevronDown
                size={16}
                className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              />
              <span className="text-sm">{isExpanded ? 'Show less' : 'Show more'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
