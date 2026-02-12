'use client';

import { useRef, useEffect } from 'react';
import { Pencil, Wand2, ChevronRight } from 'lucide-react';

export default function ImprovePanel({ isOpen, onClose, buttonRef, left = 0 }) {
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

  const improveOptions = [
    { icon: Pencil, text: 'Grammar Check', action: () => alert('Grammar Check selected') },
    { icon: Wand2, text: 'Style Enhancement', action: () => alert('Style Enhancement selected') },
    { icon: Pencil, text: 'Clarity Improvement', action: () => alert('Clarity Improvement selected') },
    { icon: Wand2, text: 'Tone Adjustment', action: () => alert('Tone Adjustment selected') },
  ];

  return (
    <div
      ref={cardRef}
      className="absolute top-full mt-2 z-50 w-[380px] bg-white rounded-xl shadow-lg border overflow-hidden"
      style={{ left: `${left}px` }}
    >
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Improve</h3>
        <div className="space-y-3">
          {improveOptions.map((item, index) => (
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
