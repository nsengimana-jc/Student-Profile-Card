import React from 'react';
import './App.css';
import Student from './assets/components/Student';
import profilePic from './assets/my picture.jpg';

function App() {
  return (
    <div className="app-container">
      <Student
        name="Jean Claude Nsengimana"
        age={22}
        course="Construction Building (BDC)"
        school="GS PAYSANNAT LD"
        description="Jean Claude Nsengimana is a dedicated 22-year-old student studying Construction Building (BDC) at GS PAYSANNAT LD, passionate about structural design, site supervision, and modern building techniques."
        avatarUrl={profilePic}
      />
    </div>
  );
}

export default App;
