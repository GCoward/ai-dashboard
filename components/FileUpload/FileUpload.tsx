'use client';

import { useCallback, useRef, useState, type DragEvent, type KeyboardEvent } from 'react';

/**
 * Props for the FileUpload component.
 */
export interface FileUploadProps {
  /**
   * Called when files are selected or dropped.
   * @param files - Array of selected File objects.
   */
  onFilesChange: (files: File[]) => void;
  /**
   * Optional string of accepted MIME types or file extensions.
   */
  accept?: string;
  /**
   * Disable interactions when the upload area is not available.
   */
  disabled?: boolean;
}

/**
 * FileUpload renders an accessible drag-and-drop upload target.
 *
 * This component is built for secure browser-side collection of files
 * before upload via serverless flows.
 */
export function FileUpload({ onFilesChange, accept = '*/*', disabled = false }: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // * Handle files selected by the user or dropped into the upload zone.
  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) {
        return;
      }
      onFilesChange(Array.from(files));
    },
    [onFilesChange]
  );

  // ? Prevent default browser handling for drag events.
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!disabled) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (disabled) {
      return;
    }
    handleFiles(event.dataTransfer.files);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (disabled) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      fileInputRef.current?.click();
    }
  };

  return (
    <section aria-labelledby="file-upload-title" className="space-y-4">
      <div>
        <h2 id="file-upload-title" className="text-xl font-semibold text-slate-900">
          Upload your asset
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Drag and drop a file, or browse your device to select one securely.
        </p>
      </div>

      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="File upload dropzone"
        aria-describedby="file-upload-description"
        onClick={() => !disabled && fileInputRef.current?.click()}
        onKeyDown={handleKeyDown}
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`group rounded-3xl border-2 border-dashed p-8 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 ${
          disabled
            ? 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
            : isDragging
            ? 'border-sky-500 bg-sky-50'
            : 'border-slate-300 bg-white hover:border-slate-400'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          aria-label="File upload input"
          disabled={disabled}
          onChange={(event) => handleFiles(event.target.files)}
          className="sr-only"
        />

        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-500 group-hover:bg-slate-200">
            <span aria-hidden="true" className="text-3xl">
              ⬆️
            </span>
          </div>
          <div className="space-y-2">
            <p className="text-base font-medium text-slate-900">Drag & drop files here</p>
            <p id="file-upload-description" className="text-sm text-slate-500">
              Supports keyboard access, focus states, and safe file selection.
            </p>
            <p className="text-sm text-slate-500">Accepted types: {accept}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
