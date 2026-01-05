// "use client";
// import React, { useState } from 'react';
// import { toast } from 'sonner';
// import { Camera, Loader2, ArrowLeft } from 'lucide-react';
// import Link from 'next/link';
// import axios from 'axios';
// import { useRouter } from 'next/navigation';
// import { motion } from 'framer-motion';

// export default function Register() {
//   const router = useRouter();
//   const [loading, setLoading] = useState(false);
//   const [image, setImage] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [noNumber, setNoNumber] = useState(false);
  
//   const [formData, setFormData] = useState({
//     fullName: '',
//     phoneNumber: '',
//     standard: '',
//     address: ''
//   });

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setImage(file);
//       setPreview(URL.createObjectURL(file));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!preview) return toast.error("Photo is mandatory");
//     if (!formData.standard) return toast.error("Select a standard");
//     if (!noNumber && !formData.phoneNumber) return toast.error("Mobile required");

//     setLoading(true);
//     const toastId = toast.loading("Creating profile...");

//     try {
//       let photoUrl = "";
//       if (image) {
//         const data = new FormData();
//         data.append("file", image);
//         data.append("upload_preset", "sabha_unsigned");
        
//         const cloudRes = await axios.post(
//           `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
//           data
//         );
//         photoUrl = cloudRes.data.secure_url;
//       }

//       const finalData = {
//         ...formData,
//         phoneNumber: noNumber ? `N/A-${Date.now()}` : formData.phoneNumber,
//         photoUrl
//       };

//       // CRITICAL: We await this so the browser doesn't cancel the request on redirect
//       await axios.post('/api/balaks', finalData);
      
//       toast.success("Balak Registered Successfully!", { id: toastId });
      
//       // Small delay to ensure DB consistency before SWR fetches on Data page
//       setTimeout(() => router.push('/data'), 500);
      
//     } catch (err) {
//       toast.error("Registration failed. Please try again.", { id: toastId });
//       setLoading(false);
//     }
//   };

//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 max-w-md mx-auto bg-[#F8FAFC] min-h-screen">
//       <Link href="/" className="inline-flex items-center text-slate-400 mb-6 gap-2 font-medium">
//         <ArrowLeft size={18} /> Back
//       </Link>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div className="flex justify-center mb-8">
//           <label className="relative cursor-pointer">
//             <div className="w-32 h-32 rounded-[2.5rem] bg-white shadow-xl flex items-center justify-center overflow-hidden border-4 border-white">
//               {preview ? <img src={preview} className="w-full h-full object-cover" /> : <Camera className="text-indigo-500" size={32} />}
//             </div>
//             <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
//           </label>
//         </div>
//         <input type="text" required placeholder="Full Name" className="w-full p-5 rounded-3xl bg-white shadow-sm outline-none font-bold" onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
//         <div className="bg-white p-4 rounded-3xl shadow-sm">
//           <button type="button" onClick={() => setNoNumber(!noNumber)} className={`text-[10px] px-3 py-1 rounded-full font-black mb-2 ${noNumber ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
//             {noNumber ? "No Number Selected" : "Don't Have Number?"}
//           </button>
//           {!noNumber && <input type="tel" required placeholder="Mobile Number" className="w-full outline-none font-bold" onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} />}
//         </div>
//         <select required className="w-full p-5 rounded-3xl bg-white shadow-sm font-bold" onChange={(e) => setFormData({...formData, standard: e.target.value})}>
//           <option value="">Select Standard</option>
//           {[...Array(10)].map((_, i) => <option key={i} value={`Std ${i+1}`}>Standard {i+1}</option>)}
//         </select>
//         <textarea required placeholder="Full Address" rows="3" className="w-full p-5 rounded-3xl bg-white shadow-sm font-bold" onChange={(e) => setFormData({...formData, address: e.target.value})} />
//         <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white p-5 rounded-[2rem] font-black text-lg shadow-xl flex justify-center items-center gap-3">
//           {loading ? <Loader2 className="animate-spin" /> : "Confirm Registration"}
//         </button>
//       </form>
//     </motion.div>
//   );
// }

"use client";
import React, { useState } from 'react';
import { toast } from 'sonner';
import { Camera, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function Register() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [noNumber, setNoNumber] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    standard: '',
    address: ''
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      // Local preview creates a URL for the UI
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!preview) return toast.error("Photo is mandatory");
    if (!formData.standard) return toast.error("Select a standard");
    if (!noNumber && !formData.phoneNumber) return toast.error("Mobile required");

    setLoading(true);
    const toastId = toast.loading("Creating profile...");

    try {
      let photoUrl = "";
      if (image) {
        const data = new FormData();
        data.append("file", image);
        data.append("upload_preset", "sabha_unsigned");
        
        // This sends the image to Cloudinary
        const cloudRes = await axios.post(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          data
        );
        
        // Cloudinary secure_url is used for our database
        photoUrl = cloudRes.data.secure_url;
      }

      const finalData = {
        ...formData,
        phoneNumber: noNumber ? `N/A-${Date.now()}` : formData.phoneNumber,
        photoUrl
      };

      await axios.post('/api/balaks', finalData);
      
      toast.success("Balak Registered Successfully!", { id: toastId });
      
      setTimeout(() => router.push('/data'), 500);
      
    } catch (err) {
      console.error(err);
      toast.error("Registration failed. Please try again.", { id: toastId });
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 max-w-md mx-auto bg-[#F8FAFC] min-h-screen">
      <Link href="/" className="inline-flex items-center text-slate-400 mb-6 gap-2 font-medium">
        <ArrowLeft size={18} /> Back
      </Link>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex justify-center mb-8">
          <label className="relative cursor-pointer">
            <div className="w-32 h-32 rounded-[2.5rem] bg-white shadow-xl flex items-center justify-center overflow-hidden border-4 border-white">
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <Camera className="text-indigo-500" size={32} />
              )}
            </div>
            {/* FIX: 'capture="environment"' opens the back camera on mobile. 
                Use 'capture="user"' for the front camera.
            */}
            <input 
              type="file" 
              className="hidden" 
              onChange={handleImageChange} 
              accept="image/*" 
              capture="environment" 
            />
          </label>
        </div>

        <input 
          type="text" 
          required 
          placeholder="Full Name" 
          className="w-full p-5 rounded-3xl bg-white shadow-sm outline-none font-bold" 
          onChange={(e) => setFormData({...formData, fullName: e.target.value})} 
        />

        <div className="bg-white p-4 rounded-3xl shadow-sm">
          <button 
            type="button" 
            onClick={() => setNoNumber(!noNumber)} 
            className={`text-[10px] px-3 py-1 rounded-full font-black mb-2 transition-colors ${noNumber ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-400'}`}
          >
            {noNumber ? "No Number Selected" : "Don't Have Number?"}
          </button>
          {!noNumber && (
            <input 
              type="tel" 
              required 
              placeholder="Mobile Number" 
              className="w-full outline-none font-bold" 
              onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} 
            />
          )}
        </div>

        <select 
          required 
          className="w-full p-5 rounded-3xl bg-white shadow-sm font-bold appearance-none" 
          onChange={(e) => setFormData({...formData, standard: e.target.value})}
        >
          <option value="">Select Standard</option>
          {[...Array(12)].map((_, i) => (
            <option key={i} value={`Std ${i+1}`}>Standard {i+1}</option>
          ))}
          <option value="College">College</option>
        </select>

        <textarea 
          required 
          placeholder="Full Address" 
          rows="3" 
          className="w-full p-5 rounded-3xl bg-white shadow-sm font-bold" 
          onChange={(e) => setFormData({...formData, address: e.target.value})} 
        />

        <button 
          type="submit" 
          disabled={loading} 
          className="w-full bg-indigo-600 text-white p-5 rounded-[2rem] font-black text-lg shadow-xl flex justify-center items-center gap-3 active:scale-95 transition-transform"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Confirm Registration"}
        </button>
      </form>
    </motion.div>
  );
}