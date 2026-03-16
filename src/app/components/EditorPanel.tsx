import { useState, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import { X, Palette, Type, Square, Download, Upload, RotateCcw } from 'lucide-react';
import { useEditor } from '../context/EditorContext';

export function EditorPanel() {
  const { selectedElement, content, updateContent, selectElement } = useEditor();
  const [activeTab, setActiveTab] = useState<'colors' | 'text' | 'shape'>('text');
  
  if (!selectedElement) return null;

  const elementData = content[selectedElement] || {};

  const handleTextChange = (key: string, value: any) => {
    updateContent(selectedElement, { [key]: value });
  };

  const handleColorChange = (key: string, value: any) => {
    updateContent(selectedElement, { [key]: value });
  };

  const handleShapeChange = (key: string, value: any) => {
    updateContent(selectedElement, { [key]: value });
  };

  const exportData = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'innovrative-design.json';
    link.click();
  };

  const importData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          Object.keys(imported).forEach((key) => {
            updateContent(key, imported[key]);
          });
        } catch (error) {
          alert('Invalid file format');
        }
      };
      reader.readAsText(file);
    }
  };

  const resetToDefaults = () => {
    if (confirm('Reset all changes to default? This cannot be undone.')) {
      localStorage.removeItem('innovrative-content');
      window.location.reload();
    }
  };

  return (
    <div className="fixed right-6 top-24 z-50 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 flex items-center justify-between">
        <h3 className="font-semibold text-white">Edit Element</h3>
        <button
          onClick={() => selectElement(null)}
          className="text-white hover:bg-white/20 rounded-lg p-1 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 transition-colors ${
            activeTab === 'text'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Type className="w-4 h-4" />
          Text
        </button>
        <button
          onClick={() => setActiveTab('colors')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 transition-colors ${
            activeTab === 'colors'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Palette className="w-4 h-4" />
          Colors
        </button>
        <button
          onClick={() => setActiveTab('shape')}
          className={`flex-1 py-3 flex items-center justify-center gap-2 transition-colors ${
            activeTab === 'shape'
              ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Square className="w-4 h-4" />
          Shape
        </button>
      </div>

      {/* Content */}
      <div className="p-4 max-h-96 overflow-y-auto">
        {activeTab === 'text' && (
          <div className="space-y-4">
            {elementData.text !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Text Content</label>
                <textarea
                  value={elementData.text}
                  onChange={(e) => handleTextChange('text', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={3}
                />
              </div>
            )}

            {elementData.title !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={elementData.title}
                  onChange={(e) => handleTextChange('title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}

            {elementData.description !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={elementData.description}
                  onChange={(e) => handleTextChange('description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows={4}
                />
              </div>
            )}

            {elementData.logoUrl !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
                <input
                  type="text"
                  value={elementData.logoUrl}
                  onChange={(e) => handleTextChange('logoUrl', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="https://example.com/logo.png"
                />
              </div>
            )}

            {elementData.logoHeight !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Logo Height</label>
                <input
                  type="text"
                  value={elementData.logoHeight}
                  onChange={(e) => handleTextChange('logoHeight', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="32px"
                />
              </div>
            )}

            {elementData.icon !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                <select
                  value={elementData.icon}
                  onChange={(e) => handleTextChange('icon', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="Glasses">Glasses</option>
                  <option value="Globe">Globe</option>
                  <option value="Sparkles">Sparkles</option>
                  <option value="Megaphone">Megaphone</option>
                  <option value="Video">Video</option>
                  <option value="Rocket">Rocket</option>
                  <option value="Lightbulb">Lightbulb</option>
                  <option value="TrendingUp">TrendingUp</option>
                  <option value="Target">Target</option>
                  <option value="Users">Users</option>
                  <option value="Zap">Zap</option>
                </select>
              </div>
            )}

            {elementData.gradient !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Gradient</label>
                <select
                  value={elementData.gradient}
                  onChange={(e) => handleTextChange('gradient', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="from-purple-600 to-pink-600">Purple to Pink</option>
                  <option value="from-blue-600 to-cyan-600">Blue to Cyan</option>
                  <option value="from-emerald-600 to-teal-600">Emerald to Teal</option>
                  <option value="from-orange-600 to-red-600">Orange to Red</option>
                  <option value="from-indigo-600 to-purple-600">Indigo to Purple</option>
                </select>
              </div>
            )}

            {elementData.fontSize !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                <input
                  value={elementData.fontSize}
                  onChange={(e) => handleTextChange('fontSize', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. 1.5rem or 24px"
                />
              </div>
            )}

            {elementData.fontFamily !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                <input
                  value={elementData.fontFamily}
                  onChange={(e) => handleTextChange('fontFamily', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. Inter, Arial, sans-serif"
                />
              </div>
            )}

            {elementData.fontWeight !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Font Weight</label>
                <input
                  value={elementData.fontWeight}
                  onChange={(e) => handleTextChange('fontWeight', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. 600, bold"
                />
              </div>
            )}

            {elementData.icon !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon (suggestion)</label>
                <select
                  value={elementData.icon}
                  onChange={(e) => handleTextChange('icon', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="Rocket">Rocket</option>
                  <option value="Lightbulb">Lightbulb</option>
                  <option value="TrendingUp">TrendingUp</option>
                  <option value="Globe">Globe</option>
                  <option value="Sparkles">Sparkles</option>
                  <option value="Megaphone">Megaphone</option>
                  <option value="Video">Video</option>
                  <option value="Code">Code</option>
                  <option value="Zap">Zap</option>
                  <option value="Heart">Heart</option>
                  <option value="Target">Target</option>
                  <option value="Users">Users</option>
                </select>
              </div>
            )}

            {(Object.keys(elementData).length === 0 ||
              (elementData.text === undefined &&
                elementData.fontSize === undefined &&
                !Array.isArray(elementData.items))) ? (
              <p className="text-gray-500 text-center py-8">No text properties available for this element</p>
            ) : null}
          </div>
        )}

        {activeTab === 'colors' && (
          <div className="space-y-4">
            {elementData.color !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
                <HexColorPicker color={elementData.color} onChange={(c) => handleColorChange('color', c)} />
                <input
                  type="text"
                  value={elementData.color}
                  onChange={(e) => handleColorChange('color', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            )}
            {elementData.bgColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Background Color</label>
                <HexColorPicker color={elementData.bgColor} onChange={(c) => handleColorChange('bgColor', c)} />
                <input
                  type="text"
                  value={elementData.bgColor}
                  onChange={(e) => handleColorChange('bgColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            )}
            {elementData.bgGradient !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Background Gradient</label>
                <select
                  value={elementData.bgGradient}
                  onChange={(e) => handleColorChange('bgGradient', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="from-slate-950 via-blue-950 to-slate-950">Blue Dark</option>
                  <option value="from-purple-950 via-pink-950 to-purple-950">Purple Pink</option>
                  <option value="from-green-950 via-emerald-950 to-green-950">Green Emerald</option>
                  <option value="from-orange-950 via-red-950 to-orange-950">Orange Red</option>
                  <option value="from-slate-900 to-slate-800">Slate Gray</option>
                  <option value="from-indigo-950 via-purple-950 to-indigo-950">Indigo Purple</option>
                </select>
              </div>
            )}
            {elementData.cardBgColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Background Color</label>
                <HexColorPicker
                  color={elementData.cardBgColor}
                  onChange={(c) => handleColorChange('cardBgColor', c)}
                />
                <input
                  type="text"
                  value={elementData.cardBgColor}
                  onChange={(e) => handleColorChange('cardBgColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="#FFFFFF"
                />
              </div>
            )}

            {elementData.cardHoverBgColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Hover Background Color</label>
                <HexColorPicker
                  color={elementData.cardHoverBgColor}
                  onChange={(c) => handleColorChange('cardHoverBgColor', c)}
                />
                <input
                  type="text"
                  value={elementData.cardHoverBgColor}
                  onChange={(e) => handleColorChange('cardHoverBgColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="#FFFFFF"
                />
              </div>
            )}

            {elementData.cardBorderColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Border Color</label>
                <HexColorPicker
                  color={elementData.cardBorderColor}
                  onChange={(c) => handleColorChange('cardBorderColor', c)}
                />
                <input
                  type="text"
                  value={elementData.cardBorderColor}
                  onChange={(e) => handleColorChange('cardBorderColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="#FFFFFF"
                />
              </div>
            )}

            {elementData.cardHoverBorderColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Hover Border Color</label>
                <HexColorPicker
                  color={elementData.cardHoverBorderColor}
                  onChange={(c) => handleColorChange('cardHoverBorderColor', c)}
                />
                <input
                  type="text"
                  value={elementData.cardHoverBorderColor}
                  onChange={(e) => handleColorChange('cardHoverBorderColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="#FFFFFF"
                />
              </div>
            )}

            {elementData.iconColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon Color</label>
                <HexColorPicker color={elementData.iconColor} onChange={(c) => handleColorChange('iconColor', c)} />
                <input
                  type="text"
                  value={elementData.iconColor}
                  onChange={(e) => handleColorChange('iconColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            )}

            {elementData.titleColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title Color</label>
                <HexColorPicker color={elementData.titleColor} onChange={(c) => handleColorChange('titleColor', c)} />
                <input
                  type="text"
                  value={elementData.titleColor}
                  onChange={(e) => handleColorChange('titleColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            )}

            {elementData.descriptionColor !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description Color</label>
                <HexColorPicker color={elementData.descriptionColor} onChange={(c) => handleColorChange('descriptionColor', c)} />
                <input
                  type="text"
                  value={elementData.descriptionColor}
                  onChange={(e) => handleColorChange('descriptionColor', e.target.value)}
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            )}

            {elementData.topBarGradient !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Top Bar Gradient</label>
                <select
                  value={elementData.topBarGradient}
                  onChange={(e) => handleColorChange('topBarGradient', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="from-blue-600 to-cyan-600">Blue to Cyan</option>
                  <option value="from-amber-600 to-orange-600">Amber to Orange</option>
                  <option value="from-emerald-600 to-teal-600">Emerald to Teal</option>
                  <option value="from-purple-600 to-pink-600">Purple to Pink</option>
                  <option value="from-red-600 to-pink-600">Red to Pink</option>
                  <option value="from-indigo-600 to-purple-600">Indigo to Purple</option>
                </select>
              </div>
            )}
          </div>
        )}

        {activeTab === 'shape' && (
          <div className="space-y-4">
            {elementData.borderRadius !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Border Radius</label>
                <select
                  value={elementData.borderRadius}
                  onChange={(e) => handleShapeChange('borderRadius', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="rounded-none">None</option>
                  <option value="rounded-sm">Small</option>
                  <option value="rounded">Medium</option>
                  <option value="rounded-lg">Large</option>
                  <option value="rounded-xl">Extra Large</option>
                  <option value="rounded-2xl">2XL</option>
                  <option value="rounded-3xl">3XL</option>
                  <option value="rounded-full">Full (Pill)</option>
                </select>
              </div>
            )}

            {elementData.cardBorderRadius !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Border Radius</label>
                <select
                  value={elementData.cardBorderRadius}
                  onChange={(e) => handleShapeChange('cardBorderRadius', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="rounded-none">None</option>
                  <option value="rounded-sm">Small</option>
                  <option value="rounded">Medium</option>
                  <option value="rounded-lg">Large</option>
                  <option value="rounded-xl">Extra Large</option>
                  <option value="rounded-2xl">2XL</option>
                  <option value="rounded-3xl">3XL</option>
                  <option value="rounded-full">Full (Pill)</option>
                </select>
              </div>
            )}

            {elementData.cardHoverTransform !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Card Hover Transform</label>
                <select
                  value={elementData.cardHoverTransform}
                  onChange={(e) => handleShapeChange('cardHoverTransform', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="hover:-translate-y-1">Lift Small</option>
                  <option value="hover:-translate-y-2">Lift Medium</option>
                  <option value="hover:-translate-y-4">Lift Large</option>
                  <option value="hover:scale-105">Scale Up</option>
                  <option value="hover:rotate-1">Rotate Slight</option>
                  <option value="none">None</option>
                </select>
              </div>
            )}

            {Object.keys(elementData).filter(k =>
              k.includes('Radius') ||
              k.includes('Transform') ||
              k === 'borderRadius' ||
              k === 'cardBorderRadius' ||
              k === 'cardHoverTransform'
            ).length === 0 && (
              <p className="text-gray-500 text-center py-8">No shape properties available for this element</p>
            )}
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="border-t border-gray-200 p-4 bg-gray-50 space-y-2">
        <div className="flex gap-2">
          <button
            onClick={exportData}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <label className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm cursor-pointer">
            <Upload className="w-4 h-4" />
            Import
            <input type="file" accept=".json" onChange={importData} className="hidden" />
          </label>
        </div>
        <button
          onClick={resetToDefaults}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
