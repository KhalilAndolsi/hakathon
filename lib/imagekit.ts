/**
 * ImageKit utility functions for image upload and URL generation
 * 
 * Environment variables required:
 * - NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY: Public key for ImageKit
 * - NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT: URL endpoint for ImageKit
 * - IMAGEKIT_PRIVATE_KEY: Private key (server-side only)
 */

export const IMAGEKIT_CONFIG = {
  publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || '',
  urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || '',
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || '',
};

export interface ImageKitUploadResponse {
  fileId: string;
  name: string;
  filePath: string;
  url: string;
  type: string;
  size: number;
  isPrivateFile: boolean;
  customCoordinates: null;
  fileMetadata: {
    width?: number;
    height?: number;
    duration?: number;
  };
  embedsMetadata: null;
  createdAt: string;
  updatedAt: string;
  mime: string;
  isArchived: boolean;
  archiveScheduledAt: null;
}

/**
 * Generate optimized image URL from ImageKit
 * @param path - The path to the image (e.g., '/products/product-1.jpg')
 * @param options - Transformation options
 */
export function getImageKitUrl(
  path: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number;
    progressive?: boolean;
  }
): string {
  if (!IMAGEKIT_CONFIG.urlEndpoint) {
    console.warn('ImageKit URL endpoint not configured');
    return '';
  }

  let url = `${IMAGEKIT_CONFIG.urlEndpoint}${path}`;

  const params = new URLSearchParams();

  if (options?.width) params.append('w', options.width.toString());
  if (options?.height) params.append('h', options.height.toString());
  if (options?.quality) params.append('q', options.quality.toString());
  if (options?.progressive) params.append('progressive', 'true');

  if (params.toString()) {
    url += `?${params.toString()}`;
  }

  return url;
}

/**
 * Validate image file before upload
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxSize = 5 * 1024 * 1024; // 5MB

  if (!validTypes.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Allowed: JPG, PNG, WebP' };
  }

  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 5MB limit' };
  }

  return { valid: true };
}

/**
 * Upload image to ImageKit
 * This function is called from the client and communicates with the API route
 */
export async function uploadImageToImageKit(
  file: File
): Promise<{ success: boolean; url?: string; error?: string }> {
  try {
    const validation = validateImageFile(file);
    if (!validation.valid) {
      return { success: false, error: validation.error };
    }

    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.error || 'Upload failed' };
    }

    return { success: true, url: data.url };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Upload failed',
    };
  }
}
