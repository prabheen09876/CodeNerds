import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { User } from '@supabase/supabase-js';
import { LogOut, Upload, Image as ImageIcon, Trash2, Plus } from 'lucide-react';

interface AdminDashboardProps {
  user: User;
}

interface TeamImage {
  id: string;
  image_url: string;
  title: string;
  description: string;
  category: string;
  created_at: string;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [images, setImages] = useState<TeamImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [newImage, setNewImage] = useState({
    title: '',
    description: '',
    category: 'projects'
  });

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    const { data, error } = await supabase
      .from('team_images')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setImages(data);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `images/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('team-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('team-images')
        .getPublicUrl(filePath);

      const { error: dbError } = await supabase
        .from('team_images')
        .insert([{
          image_url: publicUrl,
          title: newImage.title,
          description: newImage.description,
          category: newImage.category
        }]);

      if (dbError) throw dbError;

      setNewImage({ title: '', description: '', category: 'projects' });
      fetchImages();
    } catch (error) {
      console.error('Error uploading image:', error);
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id: string, imageUrl: string) => {
    try {
      // Extract file path from URL
      const fileName = imageUrl.split('/').pop();
      if (fileName) {
        await supabase.storage
          .from('team-images')
          .remove([`images/${fileName}`]);
      }

      const { error } = await supabase
        .from('team_images')
        .delete()
        .eq('id', id);

      if (!error) {
        fetchImages();
      }
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-md border-b border-gray-700/30 p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">CodeNerds Dashboard</h1>
            <p className="text-gray-400">Welcome back, {user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-xl transition-all duration-300"
          >
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Upload Section */}
        <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
            <Upload className="h-6 w-6 text-green-400" />
            <span>Upload New Image</span>
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={newImage.title}
                  onChange={(e) => setNewImage({ ...newImage, title: e.target.value })}
                  className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors duration-300"
                  placeholder="Project title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                <select
                  value={newImage.category}
                  onChange={(e) => setNewImage({ ...newImage, category: e.target.value })}
                  className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors duration-300"
                >
                  <option value="projects">Projects</option>
                  <option value="team">Team</option>
                  <option value="events">Events</option>
                  <option value="achievements">Achievements</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  value={newImage.description}
                  onChange={(e) => setNewImage({ ...newImage, description: e.target.value })}
                  rows={4}
                  className="w-full bg-gray-900/50 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-green-400 focus:ring-1 focus:ring-green-400 transition-colors duration-300 resize-none"
                  placeholder="Describe the project or image"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Select Image</label>
              <div className="border-2 border-dashed border-gray-600 hover:border-green-400 rounded-xl p-8 text-center transition-colors duration-300">
                <ImageIcon className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                  disabled={uploading}
                />
                <label
                  htmlFor="image-upload"
                  className={`cursor-pointer text-gray-300 hover:text-green-400 transition-colors duration-300 ${
                    uploading ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {uploading ? 'Uploading...' : 'Click to upload image'}
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Images Grid */}
        <div className="bg-gray-800/40 backdrop-blur-sm border border-gray-700/30 rounded-3xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
            <ImageIcon className="h-6 w-6 text-green-400" />
            <span>Uploaded Images</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image) => (
              <div key={image.id} className="group bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-700/30 hover:border-green-400/30 transition-all duration-300">
                <img 
                  src={image.image_url}
                  alt={image.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-1">{image.title}</h3>
                  <p className="text-gray-400 text-sm mb-2">{image.description}</p>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                    {image.category}
                  </span>
                  <button
                    onClick={() => deleteImage(image.id, image.image_url)}
                    className="mt-3 w-full flex items-center justify-center space-x-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 px-4 py-2 rounded-xl transition-all duration-300"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {images.length === 0 && (
            <div className="text-center py-12">
              <ImageIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">No images uploaded yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;