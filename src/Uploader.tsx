

import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, ZoomIn, FileImage } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from './components/ui/Card';
import { useToast } from '@/hooks/use-toast';

interface MedicalImageUploadProps {
  onImageSelect?: (file: File) => void;
  maxSize?: number; // in MB
  className?: string;
  
  onPreviewUrlChange?: (url: string) => void
  isOpenSidbar : boolean
}

const Uploader: React.FC<MedicalImageUploadProps> = ({
  onImageSelect,
  maxSize = 10,
  className = "",
  onPreviewUrlChange,
  isOpenSidbar
}) => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const acceptedFormats = ['.png', '.jpg', '.jpeg', '.bmp', '.tif', '.tiff', '.dcm'];
  const acceptedMimeTypes = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/bmp',
    'image/tiff',
    'image/tif',
    'application/dicom'
  ];

  const validateFile = useCallback((file: File): boolean => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      toast({
        title: "File too large",
        description: `Please select an image smaller than ${maxSize}MB`,
        variant: "destructive",
      });
      return false;
    }

    // Check file type
    const isValidType = acceptedMimeTypes.some(type => file.type === type) ||
                       acceptedFormats.some(format => file.name.toLowerCase().endsWith(format));
    
    if (!isValidType) {
      toast({
        title: "Invalid file type",
        description: "Please select a valid medical image format (PNG, JPG, BMP, TIF, DCM)",
        variant: "destructive",
      });
      return false;
    }

    return true;
  }, [maxSize,toast]);

  const handleFileSelect = useCallback((file: File) => {
    if (!validateFile(file)) return;

    setSelectedImage(file);
    
    // Create preview URL
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

   onPreviewUrlChange?.(url);

    
    // Call callback
    onImageSelect?.(file);

    toast({
      title: "Image uploaded successfully",
      description: `${file.name} is ready for analysis`,
    });
  }, [validateFile, onImageSelect,toast]);

  const handleFileInput = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    
    const file = event.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleRemoveImage = useCallback(() => {
    setSelectedImage(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [previewUrl]);

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const formatFileSize = useCallback((bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }, []);

  return (
    <div className={` ${isOpenSidbar ? "w-[calc(50%+8rem)]": " max-w-1/2 w-full"} mx-auto ${className}`}>
 

      <Card className="overflow-hidden ">
        {!selectedImage ? (
          <div
            className={`
              relative  bg-slate-50  transition-all duration-200 cursor-pointer
              ${isDragOver 
                ? 'border-medical-primary bg-upload-hover' 
                : 'border-upload-border bg-upload-bg hover:bg-upload-hover'
              }
            `}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={handleUploadClick}
          >
            <div className="p-12 text-center">
              <Upload className="w-16 h-16 text-medical-primary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Drag and drop your medical image here
              </h3>
              <p className="text-muted-foreground mb-4">
                or click to browse your files
              </p>
              <Button variant="outline" className="mb-4">
                <FileImage className="w-4 h-4 mr-2" />
                Choose File
              </Button>
              <div className="text-xs text-muted-foreground">
                <p>Supported formats: PNG, JPG, BMP, TIF, DCM</p>
                <p>Maximum file size: {maxSize}MB</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="relative">
            <div className="p-4 bg-card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <FileImage className="w-5 h-5 text-medical-primary" />
                  <div>
                    <p className="font-medium text-foreground">{selectedImage.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatFileSize(selectedImage.size)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(previewUrl || '', '_blank')}
                  >
                    <ZoomIn className="w-4 h-4 mr-1" />
                    View Full Size
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleRemoveImage}
                  >
                    <X className="w-4 h-4 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
              
              {previewUrl && (
                <div className="relative bg-muted rounded-lg overflow-hidden">
                  <img
                    src={previewUrl}
                    alt="Medical image preview"
                    className="w-full h-64 object-contain"
                  />
                  <div className="absolute top-2 right-2">
                    <div className="bg-card/90 backdrop-blur-sm rounded px-2 py-1 text-xs text-foreground">
                      Preview
                    </div>
                  </div>
                </div>
              )}
              
              <div className="mt-4 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Ready for AI analysis
                </div>
                <Button onClick={handleUploadClick} variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-1" />
                  Change Image
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedFormats.join(',')}
        onChange={handleFileInput}
        className="hidden"
      />
    </div>
  );
};

export default Uploader;