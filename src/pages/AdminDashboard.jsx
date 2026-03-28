import React, { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import '../index.css';

const AdminDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRating, setFilterRating] = useState('0');

  useEffect(() => {
    const q = query(collection(db, 'feedbacks'), orderBy('created_at', 'desc'));
    
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fbData = [];
      querySnapshot.forEach((doc) => {
        fbData.push({ id: doc.id, ...doc.data() });
      });
      setFeedbacks(fbData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching feedbacks: ", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredFeedbacks = feedbacks.filter((fb) => {
    const matchesSearch = fb.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          fb.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          fb.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRating = filterRating === '0' || fb.rating === parseInt(filterRating);
    
    return matchesSearch && matchesRating;
  });

  const avgRating = feedbacks.length > 0 
    ? (feedbacks.reduce((acc, curr) => acc + curr.rating, 0) / feedbacks.length).toFixed(1)
    : 0;

  return (
    <div>
      <div className="dashboard-header">
        <h2>நிர்வாகம் (Dashboard)</h2>
        <div className="controls">
          <input 
            type="text" 
            className="form-control" 
            placeholder="தேடவும்..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '250px' }}
          />
          <select 
            className="form-control"
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            style={{ width: 'auto' }}
          >
            <option value="0">அனைத்து மதிப்பீடுகள்</option>
            <option value="5">5 நட்சத்திரங்கள்</option>
            <option value="4">4 நட்சத்திரங்கள்</option>
            <option value="3">3 நட்சத்திரங்கள்</option>
            <option value="2">2 நட்சத்திரங்கள்</option>
            <option value="1">1 நட்சத்திரம்</option>
          </select>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-title">சராசரி மதிப்பீடு</div>
        <div className="stat-value">{avgRating} / 5.0</div>
      </div>

      <div className="card table-container">
        {loading ? (
          <p>ஏற்றுகிறது (Loading)...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>பெயர்</th>
                <th>மின்னஞ்சல்</th>
                <th>பிரிவு</th>
                <th>மதிப்பீடு</th>
                <th>கருத்து</th>
                <th>தேதி</th>
              </tr>
            </thead>
            <tbody>
              {filteredFeedbacks.length > 0 ? (
                filteredFeedbacks.map((fb) => (
                  <tr key={fb.id}>
                    <td>{fb.name}</td>
                    <td>{fb.email}</td>
                    <td>{fb.category}</td>
                    <td style={{ color: '#ffc107', fontSize: '1.2rem' }}>
                      {'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}
                    </td>
                    <td>{fb.message}</td>
                    <td>
                      {fb.created_at ? new Date(fb.created_at.toDate()).toLocaleDateString('ta-IN') : 'N/A'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center' }}>
                    தரவு எதுவும் இல்லை (No data found)
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
