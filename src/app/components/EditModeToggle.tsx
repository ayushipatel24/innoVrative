import { Edit3, Eye } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useEditor } from '../context/EditorContext';

type Position = { top: number; left: number };

const STORAGE_KEY = 'innovrative-edit-toggle-position';

export function EditModeToggle() {
  const { editMode, toggleEditMode } = useEditor();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [position, setPosition] = useState<Position>({ top: 16, left: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    startX: 0,
    startY: 0,
    startLeft: 0,
    startTop: 0,
    moved: false,
  });

  const buttonStyle = useMemo(
    () => ({
      top: position.top,
      left: position.left,
    }),
    [position]
  );

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed: Position = JSON.parse(saved);
        setPosition(parsed);
        return;
      } catch {
        // ignore
      }
    }

    // Default to top-right position once we can measure the button
    const setDefaultPosition = () => {
      const btn = buttonRef.current;
      if (!btn) return;
      const { innerWidth, innerHeight } = window;
      const { width, height } = btn.getBoundingClientRect();
      setPosition({
        top: 16,
        left: Math.max(innerWidth - width - 24, 16),
      });
    };

    setDefaultPosition();
    window.addEventListener('resize', setDefaultPosition);
    return () => window.removeEventListener('resize', setDefaultPosition);
  }, []);

  const clampToViewport = (pos: Position) => {
    const btn = buttonRef.current;
    if (!btn) return pos;
    const { innerWidth, innerHeight } = window;
    const { width, height } = btn.getBoundingClientRect();

    return {
      left: Math.min(Math.max(pos.left, 8), innerWidth - width - 8),
      top: Math.min(Math.max(pos.top, 8), innerHeight - height - 8),
    };
  };

  const savePosition = (pos: Position) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(pos));
  };

  const onPointerMove = (event: PointerEvent) => {
    event.preventDefault();
    const { startX, startY, startLeft, startTop } = dragState.current;

    const next = {
      left: startLeft + (event.clientX - startX),
      top: startTop + (event.clientY - startY),
    };

    dragState.current.moved = true;
    setPosition(clampToViewport(next));
  };

  const onPointerUp = () => {
    if (dragState.current.moved) {
      savePosition(position);
    }
    setIsDragging(false);

    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    // Ignore right-click, etc.
    if (event.button !== 0) return;

    dragState.current = {
      startX: event.clientX,
      startY: event.clientY,
      startLeft: position.left,
      startTop: position.top,
      moved: false,
    };

    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const handleClick = () => {
    if (!dragState.current.moved) {
      toggleEditMode();
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      onPointerDown={onPointerDown}
      style={buttonStyle}
      className={`fixed z-[51] flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg ${
        editMode
          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600'
          : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700'
      } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
    >
      {editMode ? (
        <>
          <Eye className="w-5 h-5" />
          Preview Mode
        </>
      ) : (
        <>
          <Edit3 className="w-5 h-5" />
          Edit Mode
        </>
      )}
    </button>
  );
}
