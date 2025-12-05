import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  selectedImage: File | null;
  onClear: () => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, selectedImage, onClear }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert("Please upload an image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onImageSelected(file);
  };

  const handleClear = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    onClear();
  };

  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      {!selectedImage ? (
        <div
          className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-all duration-300 cursor-pointer overflow-hidden group
            ${dragActive ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]' : 'border-gray-700 hover:border-indigo-500/50 hover:bg-gray-800/50'}
          `}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="p-4 rounded-full bg-gray-800 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
            <Upload className="w-8 h-8 text-indigo-400" />
          </div>
          
          <h3 className="text-lg font-semibold text-white mb-2">Upload your Logo</h3>
          <p className="text-gray-400 text-sm mb-4">Drag & drop or click to browse</p>
          <p className="text-xs text-gray-500">Supports PNG, JPG, WEBP</p>
          
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleChange}
          />
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden border border-gray-700 bg-gray-800/50 shadow-2xl">
          <div className="absolute top-3 right-3 z-10">
            <button 
              onClick={(e) => { e.stopPropagation(); handleClear(); }}
              className="p-1.5 bg-black/60 hover:bg-red-500/80 text-white rounded-full backdrop-blur-sm transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg bg-gray-900 flex items-center justify-center border border-gray-700 overflow-hidden shrink-0">
               {previewUrl && <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-medium truncate">{selectedImage.name}</h4>
              <p className="text-gray-400 text-sm">{(selectedImage.size / 1024).toFixed(1)} KB</p>
            </div>
            <div className="flex items-center text-green-400 text-sm font-medium">
              <ImageIcon className="w-4 h-4 mr-1.5" />
              Ready
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
