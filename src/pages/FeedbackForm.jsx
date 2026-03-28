import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { db } from '../firebase';
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import '../index.css';

const FeedbackForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'சேவை',
    rating: 0,
    message: ''
  });

  const categories = ["சேவை", "தயாரிப்பு", "ஆதரவு", "மற்றவை"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRating = (rate) => {
    setFormData(prev => ({ ...prev, rating: rate }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (!formData.name || !formData.email || !formData.message || formData.rating === 0) {
  //     toast.error('தயவுசெய்து அனைத்து கட்டாய புலங்களையும் நிரப்பவும் (மதிப்பீடு உட்பட)');
  //     return;
  //   }

  //   setLoading(true);
  //   const loadingToast = toast.loading('சமர்ப்பிக்கிறது...');

  //   try {
  //     await addDoc(collection(db, 'feedbacks'), {
  //       ...formData,
  //       created_at: serverTimestamp()
  //     });
  //     toast.success('நன்றி! உங்கள் கருத்து வெற்றிகரமாக பதிவு செய்யப்பட்டது', { id: loadingToast });
  //     navigate('/');
  //   } catch (error) {
  //     console.error("Error adding document: ", error);
  //     toast.error('பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.', { id: loadingToast });
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const handleSubmit = async (e) => {
  e.preventDefault();

  // Basic validation
  if (!formData?.name?.trim()) {
    toast.error("தயவுசெய்து பெயரை உள்ளிடவும்");
    return;
  }

  if (!formData?.email?.trim()) {
    toast.error("தயவுசெய்து மின்னஞ்சலை உள்ளிடவும்");
    return;
  }

  if (!formData?.message?.trim()) {
    toast.error("தயவுசெய்து கருத்தை உள்ளிடவும்");
    return;
  }

  if (!formData?.rating || formData.rating === 0) {
    toast.error("தயவுசெய்து மதிப்பீட்டை தேர்வு செய்யவும்");
    return;
  }

  setLoading(true);
  const loadingToast = toast.loading("சமர்ப்பிக்கப்படுகிறது...");

  try {
    console.log("Submitting Data:", formData);

    const docRef = await addDoc(collection(db, "feedbacks"), {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
      rating: Number(formData.rating),
      created_at: serverTimestamp(),
    });

    console.log("Saved with ID:", docRef.id);

    toast.success("நன்றி! உங்கள் கருத்து வெற்றிகரமாக பதிவு செய்யப்பட்டது", {
      id: loadingToast,
    });

    // Reset form (optional but recommended)
    setFormData({
      name: "",
      email: "",
      message: "",
      rating: 0,
    });

    setIsSubmitted(true);
    setTimeout(() => {
      navigate("/");
    }, 3000);
  } catch (error) {
    console.error("Firestore Error:", error);

    let errorMessage = "பிழை ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்.";

    if (error.code === "permission-denied") {
      errorMessage = "அனுமதி இல்லை. Firestore rules சரிபார்க்கவும்.";
    }

    toast.error(errorMessage, { id: loadingToast });
  } finally {
    setLoading(false);
  }
};

  if (isSubmitted) {
    return (
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#ffffff', color: '#333',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 9999
      }}>
        <style>{`
          .gpay-checkmark {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            display: block;
            stroke-width: 3;
            stroke: #fff;
            stroke-miterlimit: 10;
            margin: 10% auto 20px auto;
            box-shadow: inset 0px 0px 0px #4CAF50;
            animation: fill .4s ease-in-out .4s forwards, scale .3s ease-in-out .9s both;
          }
          .gpay-checkmark__circle {
            stroke-dasharray: 166;
            stroke-dashoffset: 166;
            stroke-width: 3;
            stroke-miterlimit: 10;
            stroke: #4CAF50;
            fill: none;
            animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
          }
          .gpay-checkmark__check {
            transform-origin: 50% 50%;
            stroke-dasharray: 48;
            stroke-dashoffset: 48;
            stroke: #fff;
            animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
          }
          @keyframes stroke { 100% { stroke-dashoffset: 0; } }
          @keyframes scale { 0%, 100% { transform: none; } 50% { transform: scale3d(1.1, 1.1, 1); } }
          @keyframes fill { 100% { box-shadow: inset 0px 0px 0px 60px #4CAF50; } }
        `}</style>

        <svg className="gpay-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
          <circle className="gpay-checkmark__circle" cx="26" cy="26" r="25" fill="none"/>
          <path className="gpay-checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
        </svg>

        <h2 style={{ fontSize: '2.5rem', textAlign: 'center', padding: '0 20px', margin: 0, color: '#4CAF50' }}>நன்றி!</h2>
        <p style={{ fontSize: '1.2rem', textAlign: 'center', marginTop: '15px', color: '#666' }}>உங்கள் கருத்து வெற்றிகரமாக பதிவு செய்யப்பட்டது.</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
      <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>கருத்து படிவம்</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">பெயர் *</label>
          <input 
            type="text" 
            name="name"
            className="form-control" 
            value={formData.name}
            onChange={handleChange}
            required 
            placeholder="உங்கள் பெயர்"
          />
        </div>

        <div className="form-group">
          <label className="form-label">மின்னஞ்சல் *</label>
          <input 
            type="email" 
            name="email"
            className="form-control" 
            value={formData.email}
            onChange={handleChange}
            required 
            placeholder="உங்கள் மின்னஞ்சல்"
          />
        </div>

        <div className="form-group">
          <label className="form-label">பிரிவு</label>
          <select 
            name="category"
            className="form-control"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">மதிப்பீடு *</label>
          <div className="rating-container">
            {[1, 2, 3, 4, 5].map((star) => (
              <span 
                key={star}
                className={`star ${formData.rating >= star ? 'active' : ''}`}
                onClick={() => handleRating(star)}
              >
                ★
              </span>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">உங்கள் கருத்து *</label>
          <textarea 
            name="message"
            className="form-control" 
            value={formData.message}
            onChange={handleChange}
            required
            placeholder="உங்கள் விரிவான கருத்து..."
            style={{ minHeight: '250px' }}
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="btn-primary" 
          style={{ width: '100%' }}
          disabled={loading}
        >
          {loading ? 'சமர்ப்பிக்கிறது...' : 'சமர்ப்பிக்கவும்'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
