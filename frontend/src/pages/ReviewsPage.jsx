import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, User, Edit2, Save, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import './ReviewsPage.css';

// Initial reviews (editable by admin later)
const initialReviews = [
  {
    id: 1,
    name: 'Priya Sharma',
    rating: 5,
    date: 'January 2025',
    review: 'Absolutely love the collection at Milan Readymades! The quality of the sarees is outstanding and the staff is very helpful. I found the perfect outfit for my sister\'s wedding. Highly recommended!',
    location: 'Vadapalani, Chennai'
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    rating: 5,
    date: 'December 2024',
    review: 'Great variety in men\'s traditional wear. I bought a silk kurta for Diwali and received so many compliments. The fabric quality is top-notch and prices are very reasonable.',
    location: 'T Nagar, Chennai'
  },
  {
    id: 3,
    name: 'Meena Venkatesh',
    rating: 4,
    date: 'November 2024',
    review: 'Milan Readymades has become my go-to store for all occasions. Their ethnic wear collection is beautiful and they have something for everyone in the family. The kids section is adorable!',
    location: 'Porur, Chennai'
  },
  {
    id: 4,
    name: 'Arun Prakash',
    rating: 5,
    date: 'October 2024',
    review: 'Excellent shopping experience! The store has a wonderful collection of both traditional and contemporary clothing. Staff is knowledgeable and patient. Will definitely visit again.',
    location: 'Ashok Nagar, Chennai'
  }
];

export const ReviewsPage = () => {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState(initialReviews);
  const [editingId, setEditingId] = useState(null);
  const [editedReview, setEditedReview] = useState({});

  const handleEdit = (review) => {
    setEditingId(review.id);
    setEditedReview({ ...review });
  };

  const handleSave = (id) => {
    setReviews(reviews.map(r => r.id === id ? editedReview : r));
    setEditingId(null);
    setEditedReview({});
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditedReview({});
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={20}
        className={index < rating ? 'star-filled' : 'star-empty'}
        fill={index < rating ? 'currentColor' : 'none'}
      />
    ));
  };

  return (
    <div className="reviews-page" data-testid="reviews-page">
      <div className="page-header">
        <Button variant="ghost" onClick={() => navigate('/')} className="back-btn" data-testid="back-btn">
          <ArrowLeft size={20} /> Back to Home
        </Button>
        <h1 className="page-title" data-testid="page-title">Customer Reviews</h1>
        <p className="page-subtitle">What our customers say about us</p>
      </div>

      <div className="reviews-container">
        {reviews.map(review => (
          <Card key={review.id} className="review-card" data-testid={`review-card-${review.id}`}>
            <CardContent className="review-content">
              {editingId === review.id ? (
                // Edit Mode
                <div className="edit-mode">
                  <div className="edit-header">
                    <input
                      type="text"
                      value={editedReview.name}
                      onChange={(e) => setEditedReview({ ...editedReview, name: e.target.value })}
                      className="edit-input-name"
                      data-testid={`edit-name-${review.id}`}
                    />
                    <div className="edit-actions">
                      <Button size="sm" onClick={() => handleSave(review.id)} data-testid={`save-btn-${review.id}`}>
                        <Save size={16} /> Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleCancel} data-testid={`cancel-btn-${review.id}`}>
                        <X size={16} /> Cancel
                      </Button>
                    </div>
                  </div>
                  <textarea
                    value={editedReview.review}
                    onChange={(e) => setEditedReview({ ...editedReview, review: e.target.value })}
                    className="edit-textarea"
                    rows={4}
                    data-testid={`edit-review-${review.id}`}
                  />
                  <input
                    type="text"
                    value={editedReview.location}
                    onChange={(e) => setEditedReview({ ...editedReview, location: e.target.value })}
                    className="edit-input-location"
                    data-testid={`edit-location-${review.id}`}
                  />
                </div>
              ) : (
                // View Mode
                <>
                  <div className="review-header">
                    <div className="reviewer-info">
                      <div className="reviewer-avatar">
                        <User size={24} />
                      </div>
                      <div>
                        <h3 className="reviewer-name">{review.name}</h3>
                        <p className="review-location">{review.location}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => handleEdit(review)} data-testid={`edit-btn-${review.id}`}>
                      <Edit2 size={16} /> Edit
                    </Button>
                  </div>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                    <span className="review-date">{review.date}</span>
                  </div>
                  <p className="review-text">{review.review}</p>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};