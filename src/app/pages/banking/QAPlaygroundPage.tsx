import { useState } from 'react';
import { Upload, Download, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

export default function QAPlaygroundPage() {
  const [selectedTab, setSelectedTab] = useState('modals');
  const [showModal, setShowModal] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [sliderValue, setSliderValue] = useState(50);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [expandedSection, setExpandedSection] = useState<number | null>(null);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dropZoneItems, setDropZoneItems] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      toast.success(`File uploaded: ${file.name}`);
    }
  };

  const handleDownload = () => {
    toast.success('File download started');
  };

  const handleDragStart = (item: string) => {
    setDraggedItem(item);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedItem && !dropZoneItems.includes(draggedItem)) {
      setDropZoneItems(prev => [...prev, draggedItem]);
      toast.success(`Dropped: ${draggedItem}`);
    }
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div data-testid="qa-playground-page">
      <div className="mb-6">
        <h1 className="text-3xl mb-2" data-testid="qa-playground-title">
          QA Automation Playground
        </h1>
        <p className="text-gray-600">Practice various UI automation scenarios</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md mb-6">
        <div className="border-b flex overflow-x-auto" data-testid="playground-tabs">
          {['modals', 'forms', 'tables', 'interactions', 'states'].map(tab => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 font-medium border-b-2 transition ${
                selectedTab === tab
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
              data-testid={`tab-${tab}`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="p-6">
          {selectedTab === 'modals' && (
            <div className="space-y-6" data-testid="modals-section">
              <div>
                <h3 className="text-lg font-semibold mb-4">Modal & Drawer Examples</h3>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowModal(true)}
                    className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
                    data-testid="open-modal-btn"
                  >
                    Open Modal
                  </button>
                  <button
                    onClick={() => setShowDrawer(true)}
                    className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-600"
                    data-testid="open-drawer-btn"
                  >
                    Open Drawer
                  </button>
                  <button
                    onClick={() => toast.info('This is a toast notification')}
                    className="px-4 py-2 bg-purple-700 text-white rounded hover:bg-purple-600"
                    data-testid="show-toast-btn"
                  >
                    Show Toast
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Are you sure you want to proceed?')) {
                        toast.success('Confirmed!');
                      }
                    }}
                    className="px-4 py-2 bg-orange-700 text-white rounded hover:bg-orange-600"
                    data-testid="show-confirm-btn"
                  >
                    Show Confirm
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Hidden/Visible Elements</h3>
                <button
                  onClick={() => setExpandedSection(expandedSection === 1 ? null : 1)}
                  className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600"
                  data-testid="toggle-hidden-element"
                >
                  Toggle Hidden Content
                </button>
                {expandedSection === 1 && (
                  <div className="mt-4 p-4 bg-blue-50 rounded" data-testid="hidden-content">
                    This content was hidden and is now visible!
                  </div>
                )}
              </div>
            </div>
          )}

          {selectedTab === 'forms' && (
            <div className="space-y-6" data-testid="forms-section">
              <div>
                <h3 className="text-lg font-semibold mb-4">Form Controls</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2">Multi-Select Dropdown</label>
                    <select multiple className="w-full px-4 py-2 border border-gray-300 rounded" data-testid="multi-select">
                      <option>Option 1</option>
                      <option>Option 2</option>
                      <option>Option 3</option>
                      <option>Option 4</option>
                    </select>
                  </div>
                  <div>
                    <label className="block mb-2">Range Slider ({sliderValue})</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderValue}
                      onChange={(e) => setSliderValue(parseInt(e.target.value))}
                      className="w-full"
                      data-testid="range-slider"
                    />
                  </div>
                  <div>
                    <label className="block mb-2">Date Picker</label>
                    <input type="date" className="w-full px-4 py-2 border border-gray-300 rounded" data-testid="date-picker" />
                  </div>
                  <div>
                    <label className="block mb-2">Time Picker</label>
                    <input type="time" className="w-full px-4 py-2 border border-gray-300 rounded" data-testid="time-picker" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Radio Buttons</h3>
                <div className="space-y-2">
                  {['Option A', 'Option B', 'Option C'].map(option => (
                    <label key={option} className="flex items-center gap-2">
                      <input type="radio" name="radio-group" value={option} data-testid={`radio-${option.toLowerCase().replace(' ', '-')}`} />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'tables' && (
            <div data-testid="tables-section">
              <h3 className="text-lg font-semibold mb-4">Dynamic Table</h3>
              <table className="w-full border" data-testid="dynamic-table">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 border text-left">ID</th>
                    <th className="px-4 py-2 border text-left">Name</th>
                    <th className="px-4 py-2 border text-left">Status</th>
                    <th className="px-4 py-2 border text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map(id => (
                    <tr key={id} className="hover:bg-gray-50" data-testid={`table-row-${id}`}>
                      <td className="px-4 py-2 border">{id}</td>
                      <td className="px-4 py-2 border">Item {id}</td>
                      <td className="px-4 py-2 border">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          id % 2 === 0 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {id % 2 === 0 ? 'Active' : 'Pending'}
                        </span>
                      </td>
                      <td className="px-4 py-2 border">
                        <button className="text-blue-700 hover:underline text-sm" data-testid={`action-${id}`}>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {selectedTab === 'interactions' && (
            <div className="space-y-6" data-testid="interactions-section">
              <div>
                <h3 className="text-lg font-semibold mb-4">Hover Interaction</h3>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map(id => (
                    <div
                      key={id}
                      onMouseEnter={() => setHoveredItem(id)}
                      onMouseLeave={() => setHoveredItem(null)}
                      className="p-6 border rounded text-center cursor-pointer transition"
                      data-testid={`hover-item-${id}`}
                    >
                      <p>Hover me {id}</p>
                      {hoveredItem === id && (
                        <p className="mt-2 text-sm text-blue-700" data-testid={`hover-tooltip-${id}`}>
                          You're hovering!
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Drag and Drop</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="mb-2 font-medium">Draggable Items:</p>
                    <div className="space-y-2">
                      {['Item A', 'Item B', 'Item C'].map(item => (
                        <div
                          key={item}
                          draggable
                          onDragStart={() => handleDragStart(item)}
                          className="p-3 bg-blue-100 rounded cursor-move hover:bg-blue-200"
                          data-testid={`draggable-${item.toLowerCase().replace(' ', '-')}`}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 font-medium">Drop Zone:</p>
                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      className="min-h-40 p-4 border-2 border-dashed border-gray-300 rounded bg-gray-50"
                      data-testid="drop-zone"
                    >
                      {dropZoneItems.length === 0 ? (
                        <p className="text-gray-500 text-center">Drop items here</p>
                      ) : (
                        <div className="space-y-2">
                          {dropZoneItems.map((item, idx) => (
                            <div key={idx} className="p-2 bg-green-100 rounded" data-testid={`dropped-${idx}`}>
                              {item}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">File Upload/Download</h3>
                <div className="flex gap-4">
                  <label className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600 cursor-pointer flex items-center gap-2">
                    <Upload size={20} />
                    Upload File
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="hidden"
                      data-testid="file-upload-input"
                    />
                  </label>
                  <button
                    onClick={handleDownload}
                    className="px-4 py-2 bg-green-700 text-white rounded hover:bg-green-600 flex items-center gap-2"
                    data-testid="file-download-btn"
                  >
                    <Download size={20} />
                    Download File
                  </button>
                </div>
                {uploadedFile && (
                  <p className="mt-2 text-sm text-green-700" data-testid="uploaded-file-name">
                    Uploaded: {uploadedFile}
                  </p>
                )}
              </div>
            </div>
          )}

          {selectedTab === 'states' && (
            <div className="space-y-6" data-testid="states-section">
              <div>
                <h3 className="text-lg font-semibold mb-4">Button States</h3>
                <div className="flex gap-4 flex-wrap">
                  <button className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600" data-testid="btn-enabled">
                    Enabled
                  </button>
                  <button className="px-4 py-2 bg-gray-400 text-white rounded cursor-not-allowed" disabled data-testid="btn-disabled">
                    Disabled
                  </button>
                  <button className="px-4 py-2 bg-blue-700 text-white rounded flex items-center gap-2" data-testid="btn-loading">
                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    Loading
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Progress Bar</h3>
                <div className="w-full bg-gray-200 rounded-full h-4" data-testid="progress-bar">
                  <div className="bg-blue-700 h-4 rounded-full" style={{ width: `${sliderValue}%` }}></div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Accordion</h3>
                <div className="space-y-2">
                  {[1, 2, 3].map(id => (
                    <div key={id} className="border rounded" data-testid={`accordion-${id}`}>
                      <button
                        onClick={() => setExpandedSection(expandedSection === id ? null : id)}
                        className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                        data-testid={`accordion-header-${id}`}
                      >
                        <span>Section {id}</span>
                        <ChevronDown className={`transition-transform ${expandedSection === id ? 'rotate-180' : ''}`} size={20} />
                      </button>
                      {expandedSection === id && (
                        <div className="px-4 py-3 bg-gray-50 border-t" data-testid={`accordion-content-${id}`}>
                          Content for section {id}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" data-testid="test-modal">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-xl font-semibold mb-4">Test Modal</h3>
            <p className="mb-6">This is a modal dialog for testing purposes.</p>
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
              data-testid="close-modal-btn"
            >
              Close Modal
            </button>
          </div>
        </div>
      )}

      {/* Drawer */}
      {showDrawer && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setShowDrawer(false)}></div>
          <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg z-50 p-6" data-testid="test-drawer">
            <h3 className="text-xl font-semibold mb-4">Test Drawer</h3>
            <p className="mb-6">This is a side drawer panel for testing.</p>
            <button
              onClick={() => setShowDrawer(false)}
              className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-600"
              data-testid="close-drawer-btn"
            >
              Close Drawer
            </button>
          </div>
        </>
      )}
    </div>
  );
}
