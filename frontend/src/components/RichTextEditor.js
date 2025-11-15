// components/RichTextEditor.js - FIXED WITH BULLET LIST SUPPORT
import React, { useRef, useEffect } from 'react';
import '../css/RichTextEditor.css';

function RichTextEditor({ value, onChange, placeholder }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, text);
    handleInput(); // Trigger onChange after paste
  };

  const applyFormat = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    handleInput(); // Trigger onChange after format
  };

  return (
    <div className="rich-text-editor-container">
      {/* Toolbar */}
      <div className="rich-toolbar">
        <button
          type="button"
          onClick={() => applyFormat('bold')}
          onMouseDown={(e) => e.preventDefault()}
          title="Bold (Ctrl+B)"
          className="toolbar-btn"
        >
          <strong>B</strong>
        </button>

        <button
          type="button"
          onClick={() => applyFormat('italic')}
          onMouseDown={(e) => e.preventDefault()}
          title="Italic (Ctrl+I)"
          className="toolbar-btn"
        >
          <em>I</em>
        </button>

        <button
          type="button"
          onClick={() => applyFormat('underline')}
          onMouseDown={(e) => e.preventDefault()}
          title="Underline (Ctrl+U)"
          className="toolbar-btn"
        >
          <u>U</u>
        </button>

        <div className="toolbar-divider"></div>

        {/* ✅ FIXED: Bullet List Button */}
        <button
          type="button"
          onClick={() => applyFormat('insertUnorderedList')}
          onMouseDown={(e) => e.preventDefault()}
          title="Bullet List"
          className="toolbar-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="8" y1="6" x2="21" y2="6"></line>
            <line x1="8" y1="12" x2="21" y2="12"></line>
            <line x1="8" y1="18" x2="21" y2="18"></line>
            <line x1="3" y1="6" x2="3.01" y2="6"></line>
            <line x1="3" y1="12" x2="3.01" y2="12"></line>
            <line x1="3" y1="18" x2="3.01" y2="18"></line>
          </svg>
        </button>

        {/* ✅ ADDED: Numbered List Button */}
        <button
          type="button"
          onClick={() => applyFormat('insertOrderedList')}
          onMouseDown={(e) => e.preventDefault()}
          title="Numbered List"
          className="toolbar-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="10" y1="6" x2="21" y2="6"></line>
            <line x1="10" y1="12" x2="21" y2="12"></line>
            <line x1="10" y1="18" x2="21" y2="18"></line>
            <path d="M4 6h1v4"></path>
            <path d="M4 10h2"></path>
            <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"></path>
          </svg>
        </button>

        <button
          type="button"
          onClick={() => {
            const url = prompt('Enter URL:');
            if (url) applyFormat('createLink', url);
          }}
          onMouseDown={(e) => e.preventDefault()}
          title="Add Link"
          className="toolbar-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
          </svg>
        </button>

        <div className="toolbar-divider"></div>

        <button
          type="button"
          onClick={() => applyFormat('justifyLeft')}
          onMouseDown={(e) => e.preventDefault()}
          title="Align Left"
          className="toolbar-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="17" y1="10" x2="3" y2="10"></line>
            <line x1="21" y1="6" x2="3" y2="6"></line>
            <line x1="21" y1="14" x2="3" y2="14"></line>
            <line x1="17" y1="18" x2="3" y2="18"></line>
          </svg>
        </button>

        <button
          type="button"
          onClick={() => applyFormat('justifyCenter')}
          onMouseDown={(e) => e.preventDefault()}
          title="Align Center"
          className="toolbar-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="10" x2="6" y2="10"></line>
            <line x1="21" y1="6" x2="3" y2="6"></line>
            <line x1="21" y1="14" x2="3" y2="14"></line>
            <line x1="18" y1="18" x2="6" y2="18"></line>
          </svg>
        </button>

        <button
          type="button"
          onClick={() => applyFormat('justifyRight')}
          onMouseDown={(e) => e.preventDefault()}
          title="Align Right"
          className="toolbar-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="21" y1="10" x2="7" y2="10"></line>
            <line x1="21" y1="6" x2="3" y2="6"></line>
            <line x1="21" y1="14" x2="3" y2="14"></line>
            <line x1="21" y1="18" x2="7" y2="18"></line>
          </svg>
        </button>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        className="rich-text-editor"
        contentEditable
        onInput={handleInput}
        onPaste={handlePaste}
        data-placeholder={placeholder}
        suppressContentEditableWarning
      />
    </div>
  );
}

export default RichTextEditor;