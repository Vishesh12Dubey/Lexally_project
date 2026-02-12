'use client';

import { useRef, useEffect } from 'react';
import { Settings, ChevronRight } from 'lucide-react';

export default function CustomizePanel({ isOpen, onClose, buttonRef, left = 0 }) {
  const cardRef = useRef(null);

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

  if (!isOpen) return null;

  const customizeOptions = [
    { icon: Settings, text: 'Theme Settings', action: () => alert('Theme Settings selected') },
    { icon: Settings, text: 'Language Preferences', action: () => alert('Language Preferences selected') },
    { icon: Settings, text: 'Notification Settings', action: () => alert('Notification Settings selected') },
    { icon: Settings, text: 'Privacy Options', action: () => alert('Privacy Options selected') },
  ];

  return (
    <div
      ref={cardRef}
      className="absolute top-full mt-2 z-50 w-[380px] bg-white rounded-xl shadow-lg border overflow-hidden"
      style={{ left: `${left}px` }}
    >
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Customize</h3>
        <div className="space-y-3">
          {customizeOptions.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className="text-gray-600" />
                <span className="text-gray-900 font-medium">{item.text}</span>
              </div>
              <ChevronRight size={16} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
