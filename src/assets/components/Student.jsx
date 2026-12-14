import React, { useState } from 'react';

function Student({ name, age, course, school, description, avatarUrl }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="student-card">
      <img src={avatarUrl} alt={name} className="student-avatar" />
      <h2 className="student-name">{name}</h2>

      <div className="student-details">
        <p><strong>Age:</strong> {age}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>School:</strong> {school}</p>
      </div>

      <button
        className="show-more-btn"
        onClick={() => setShowMore(!showMore)}
      >
        {showMore ? 'Show Less' : 'Show More'}
      </button>

      {showMore && (
        <p className="student-description">{description}</p>
      )}
    </div>
  );
}

export default Student;
