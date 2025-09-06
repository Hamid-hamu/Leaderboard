import React from 'react';

function Profile() {
  return (
    <section>
      <div className="text-center mb-4">
        <i className="bi bi-person-circle profile-icon"></i>
        <h3>Hamid Maqbool</h3>
        <p><strong>Email:</strong> hamidmaqboolhamu@gmail.com</p>
        <p><strong>Role:</strong> Front End Developer</p>
        <button className="btn btn-primary mb-4">Edit Profile</button>
      </div>
    
    </section>
  );
}

export default Profile;
