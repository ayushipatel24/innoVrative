import { ReactNode } from 'react';
import { useEditor } from '../context/EditorContext';

interface EditableElementProps {
  id: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function EditableElement({ id, children, className = '', style = {} }: EditableElementProps) {
  const { editMode, selectedElement, selectElement } = useEditor();

  const isSelected = selectedElement === id;

  const handleClick = (e: React.MouseEvent) => {
    if (editMode) {
      e.stopPropagation();
      selectElement(id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`${className} ${
        editMode ? 'cursor-pointer transition-all' : ''
      } ${
        isSelected
          ? 'ring-4 ring-blue-500 ring-offset-2 relative z-10'
          : editMode
          ? 'hover:ring-2 hover:ring-blue-300 hover:ring-offset-1'
          : ''
      }`}
      style={style}
    >
      {children}
      {isSelected && (
        <div className="absolute -top-8 left-0 bg-blue-500 text-white px-3 py-1 rounded-t-lg text-xs font-semibold z-20">
          Editing: {id}
        </div>
      )}
    </div>
  );
}
