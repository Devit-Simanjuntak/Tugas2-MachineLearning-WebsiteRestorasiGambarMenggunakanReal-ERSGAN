import { useState } from 'react';
import axios from 'axios';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scale, setScale] = useState(4); // Default skala 4x
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('scale', scale); // Kirim data skala ke backend

    try {
      const response = await axios.post('http://localhost:8000/restore', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err) {
      console.error(err);
      setError('Gagal memproses gambar. Pastikan backend berjalan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-4 bg-gray-100 font-sans">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-2 tracking-tight">Restorasi Foto Lama AI</h1>
      <p className="text-gray-500 mb-8">Tingkatkan resolusi foto buram dengan Real-ESRGAN</p>

      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-4xl border border-gray-100">
        
        {/* Kontrol Input */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-8 pb-8 border-b border-gray-100">
          
          {/* File Input */}
          <div className="w-full md:w-1/2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Foto</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500
                file:mr-4 file:py-2.5 file:px-6
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-indigo-50 file:text-indigo-700
                hover:file:bg-indigo-100 cursor-pointer transition-colors"
            />
          </div>

          {/* Scale Selector */}
          <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl">
             <span className="text-sm font-medium text-gray-600">Resolusi:</span>
             <div className="flex gap-2">
                {[2, 4].map((val) => (
                  <button
                    key={val}
                    onClick={() => setScale(val)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      scale === val 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-white text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {val}x
                  </button>
                ))}
             </div>
          </div>

          {/* Tombol Proses */}
          <button
            onClick={handleUpload}
            disabled={!selectedFile || loading}
            className={`w-full md:w-auto px-8 py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 ${
              !selectedFile || loading
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30'
            }`}
          >
            {loading ? 'Memproses...' : 'Mulai Restorasi'}
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-center border border-red-100">
            {error}
          </div>
        )}

        {/* Area Display */}
        <div className="w-full bg-gray-50 rounded-2xl overflow-hidden min-h-[400px] border-2 border-dashed border-gray-200 relative flex items-center justify-center">
          
          {!preview && !loading && (
            <div className="text-gray-400 text-center">
              <p>Belum ada gambar yang dipilih</p>
            </div>
          )}

          {loading && (
            <div className="absolute inset-0 z-10 bg-white/90 flex flex-col items-center justify-center backdrop-blur-sm">
              <div className="animate-spin rounded-full h-14 w-14 border-4 border-gray-200 border-t-indigo-600 mb-4"></div>
              <p className="text-indigo-600 font-semibold animate-pulse">Menggunakan {scale}x Upscaling...</p>
            </div>
          )}

          {result ? (
            <div className="w-full">
              <ReactCompareSlider
                itemOne={<ReactCompareSliderImage src={result.original_url} alt="Original" />}
                itemTwo={<ReactCompareSliderImage src={result.restored_url} alt="Restored" />}
                className="w-full h-auto"
              />
              <div className="mt-4 flex justify-between items-center px-4 pb-4">
                <span className="text-xs text-gray-400">Diproses menggunakan: {result.device_used}</span>
                <a 
                  href={result.restored_url} 
                  download 
                  target="_blank"
                  className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium shadow-lg hover:shadow-green-500/30 transition-all"
                >
                  Download Hasil ({scale}x)
                </a>
              </div>
            </div>
          ) : (
            preview && <img src={preview} alt="Preview" className="max-h-[500px] object-contain p-4" />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;