import React, { useState } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "User",
    email: "user@gmail.com",
    phone: "9876543210",
    employment: "Salaried",
    income: "50000",
    address: "Chennai, Tamil Nadu",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="page-container">

      {/* Header */}
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>View and manage your personal information.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      {/* Profile Card */}
      <div className="profile-card">

        {/* Profile Top Section */}
        <div className="profile-top">

          <div className="profile-avatar">
            U
          </div>

          <div className="profile-info">
            <h2>{profile.name}</h2>
            <p>{profile.email}</p>
            <span className="profile-badge">
              Active User
            </span>
          </div>

        </div>

        {/* Divider */}
        <div className="profile-divider"></div>

        {/* Form */}
        <form onSubmit={handleSave}>

          <div className="profile-form-grid">

            {/* Full Name */}
            <div className="profile-form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Email */}
            <div className="profile-form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Phone */}
            <div className="profile-form-group">
              <label>Phone Number</label>

              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Employment */}
            <div className="profile-form-group">
              <label>Employment Type</label>

              <select
                name="employment"
                value={profile.employment}
                onChange={handleChange}
                disabled={!isEditing}
              >
                <option value="Salaried">Salaried</option>
                <option value="Self Employed">
                  Self Employed
                </option>
                <option value="Business">
                  Business
                </option>
              </select>
            </div>

            {/* Monthly Income */}
            <div className="profile-form-group">
              <label>Monthly Income</label>

              <input
                type="number"
                name="income"
                value={profile.income}
                onChange={handleChange}
                disabled={!isEditing}
              />
            </div>

            {/* Address */}
            <div className="profile-form-group full-width">
              <label>Address</label>

              <textarea
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!isEditing}
                rows="4"
              ></textarea>
            </div>

          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="profile-actions">

              <button
                type="button"
                className="cancel-button"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="submit-loan-button"
              >
                Save Changes
              </button>

            </div>
          )}

        </form>

      </div>

    </div>
  );
}

export default Profile;