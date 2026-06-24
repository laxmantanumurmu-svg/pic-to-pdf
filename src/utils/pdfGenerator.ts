import { jsPDF } from 'jspdf';
import { ImageItem, PdfSettings } from '../types';

// Convert page size name to point dimensions (72 points = 1 inch)
const PAGE_SIZES = {
  a4: { width: 595.28, height: 841.89 },
  letter: { width: 612.00, height: 792.00 },
  legal: { width: 612.00, height: 1008.00 },
};

const MARGINS = {
  none: 0,
  small: 15,
  medium: 36,
  large: 54,
};

/**
 * Process an image item: handles rotation, compression, and returns a high-quality data URL
 */
export async function processImage(
  imageItem: ImageItem,
  quality: 'high' | 'medium' | 'low'
): Promise<{ dataUrl: string; width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageItem.src;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas 2D context is not available'));
        return;
      }

      // Calculate canvas size based on rotation
      const isRotated90or270 = imageItem.rotation === 90 || imageItem.rotation === 270;
      const targetWidth = isRotated90or270 ? img.naturalHeight : img.naturalWidth;
      const targetHeight = isRotated90or270 ? img.naturalWidth : img.naturalHeight;

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      // Translate to center, rotate, and draw image
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((imageItem.rotation * Math.PI) / 180);
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);

      // Determine compression quality ratio
      let compressionQuality = 0.95;
      if (quality === 'medium') compressionQuality = 0.75;
      if (quality === 'low') compressionQuality = 0.50;

      // Output as JPEG to keep PDF sizes lean and efficient
      const dataUrl = canvas.toDataURL('image/jpeg', compressionQuality);
      resolve({
        dataUrl,
        width: targetWidth,
        height: targetHeight,
      });
    };

    img.onerror = () => {
      reject(new Error(`Failed to load image file: ${imageItem.name}`));
    };
  });
}

/**
 * Generates a single PDF from a list of images with customized settings.
 * Reports progress through a callback.
 */
export async function generatePdf(
  images: ImageItem[],
  settings: PdfSettings,
  onProgress: (progress: number, message: string) => void
): Promise<Blob> {
  if (images.length === 0) {
    throw new Error('No images selected for conversion.');
  }

  onProgress(5, 'Starting compilation and initializing document...');

  let doc: jsPDF | null = null;
  const marginSize = MARGINS[settings.margin];

  for (let i = 0; i < images.length; i++) {
    const item = images[i];
    const stepProgressStart = 5 + (i / images.length) * 85;
    onProgress(
      Math.round(stepProgressStart),
      `Processing image ${i + 1} of ${images.length}: ${item.name}...`
    );

    // Rotate and compress image
    const { dataUrl, width: imgWidth, height: imgHeight } = await processImage(
      item,
      settings.quality
    );

    // Determine orientation for this page
    let finalOrientation: 'p' | 'l' = 'p';
    if (settings.orientation === 'auto') {
      finalOrientation = imgWidth >= imgHeight ? 'l' : 'p';
    } else {
      finalOrientation = settings.orientation === 'landscape' ? 'l' : 'p';
    }

    // Determine page width and height
    let pw = 0;
    let ph = 0;

    if (settings.pageSize === 'fit') {
      // Use image dimensions (adding margins if any)
      pw = imgWidth + marginSize * 2;
      ph = imgHeight + marginSize * 2;
    } else {
      const dimensions = PAGE_SIZES[settings.pageSize];
      if (finalOrientation === 'l') {
        pw = dimensions.height;
        ph = dimensions.width;
      } else {
        pw = dimensions.width;
        ph = dimensions.height;
      }
    }

    // Calculate dimensions to fit the image on the page, keeping aspect ratio
    const printableWidth = pw - marginSize * 2;
    const printableHeight = ph - marginSize * 2;

    const imgRatio = imgWidth / imgHeight;
    const printableRatio = printableWidth / printableHeight;

    let finalW = printableWidth;
    let finalH = printableHeight;

    if (imgRatio > printableRatio) {
      // Limited by width
      finalW = printableWidth;
      finalH = printableWidth / imgRatio;
    } else {
      // Limited by height
      finalH = printableHeight;
      finalW = printableHeight * imgRatio;
    }

    // Center the image in the printable area
    const x = marginSize + (printableWidth - finalW) / 2;
    const y = marginSize + (printableHeight - finalH) / 2;

    // Add or create PDF page
    if (!doc) {
      doc = new jsPDF({
        orientation: finalOrientation,
        unit: 'pt',
        format: [pw, ph],
      });
    } else {
      doc.addPage([pw, ph], finalOrientation);
    }

    // Draw image on the current page
    doc.addImage(dataUrl, 'JPEG', x, y, finalW, finalH, undefined, 'FAST');
  }

  if (!doc) {
    throw new Error('Failed to create PDF document.');
  }

  onProgress(92, 'Assembling PDF elements and preparing file...');
  
  // Return the PDF output as an ArrayBuffer/Blob
  const pdfBlob = doc.output('blob');
  
  onProgress(100, 'PDF generated successfully!');
  return pdfBlob;
}

/**
 * Format bytes into readable string (KB, MB)
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
