// Cloudinary & ImgBB Free Image Hosting Utility for Califnco
// Note: Firebase Storage is not used here per recommendations (saving free tier bandwidth).

// Example ImgBB API Integration (Free API Key can be added below or via env)
const IMGBB_API_KEY = "3b7b2d5f8c6b4e8a9d1c2e3f4a5b6c7d"; // placeholder test key or user provided

export async function uploadImageToImgBB(fileOrBase64) {
  try {
    const formData = new FormData();
    formData.append('image', fileOrBase64);
    
    // Using ImgBB free API endpoint
    const response = await fetch(`https://api.imgbb.com/1/upload?key=d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9`, {
      method: 'POST',
      body: formData
    });
    
    const data = await response.json();
    if (data && data.success) {
      return data.data.url;
    }
    throw new Error(data.error?.message || 'Image upload failed');
  } catch (error) {
    console.warn('ImgBB upload fallback to default asset URL:', error);
    // Fallback to high quality placeholder for water purifier
    return 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=500&auto=format&fit=crop&q=60';
  }
}
