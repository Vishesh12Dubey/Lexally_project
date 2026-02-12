'use client';

import { useState, useRef } from 'react';
import { Plus, MessageSquare, Settings, Pencil } from 'lucide-react';
import FilesSourcesPanel from './FilesSourcesPanel';
import PromptsPanel from './PromptsPanel';
import CustomizePanel from './CustomizePanel';
import ImprovePanel from './ImprovePanel';

export default function TabsWithDropdown() {
  const [activeTab, setActiveTab] = useState('');
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [panelLeft, setPanelLeft] = useState(0);
  const filesButtonRef = useRef(null);
  const promptsButtonRef = useRef(null);
  const customizeButtonRef = useRef(null);
  const improveButtonRef = useRef(null);

  const tabs = [
    { id: 'files', label: 'Files and sources', icon: Plus, ref: filesButtonRef },
    { id: 'prompts', label: 'Prompts', icon: MessageSquare, ref: promptsButtonRef },
    { id: 'customize', label: 'Customize', icon: Settings, ref: customizeButtonRef },
    { id: 'improve', label: 'Improve', icon: Pencil, ref: improveButtonRef },
  ];

  const handleTabClick = (tabId, ref) => {
    if (activeTab === tabId && isPanelOpen) {
      setIsPanelOpen(false);
      setActiveTab('');
    } else {
      setActiveTab(tabId);
      setIsPanelOpen(true);
      setPanelLeft(ref.current.offsetLeft);
    }
  };

  const handleClose = () => {
    setIsPanelOpen(false);
    setActiveTab('');
  };

  return (
    <div className="relative flex gap-8 mb-6 border-b border-gray-200">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          ref={tab.ref}
          onClick={() => handleTabClick(tab.id, tab.ref)}
          className={`pb-2 flex items-center gap-2 ${
            activeTab === tab.id ? 'border-b-2 border-blue-500 text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <tab.icon size={16} />
          {tab.label}
        </button>
      ))}

      {activeTab === 'files' && (
        <FilesSourcesPanel
          isOpen={isPanelOpen}
          onClose={handleClose}
          buttonRef={filesButtonRef}
          left={panelLeft}
        />
      )}
      {activeTab === 'prompts' && (
        <PromptsPanel
          isOpen={isPanelOpen}
          onClose={handleClose}
          buttonRef={promptsButtonRef}
          left={panelLeft}
        />
      )}
      {activeTab === 'customize' && (
        <CustomizePanel
          isOpen={isPanelOpen}
          onClose={handleClose}
          buttonRef={customizeButtonRef}
          left={panelLeft}
        />
      )}
      {activeTab === 'improve' && (
        <ImprovePanel
          isOpen={isPanelOpen}
          onClose={handleClose}
          buttonRef={improveButtonRef}
          left={panelLeft}
        />
      )}
    </div>
  );
}
