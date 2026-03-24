import React from "react";
import "./AccountSettings.css";
const profilePic =
  "https://lh3.googleusercontent.com/aida/ADBb0ui90e05j5eTcSVu0EnXJE3_qBHDPpBDPuzP2eXzYD3OSH8LxERawJaWYrhZ-DeFUUZVZkmnfQWdWSRPyH_MfFJirj_w4bs9MlcbnPyq07iQCBUZwuVi00YbJMOLSuWkf9p1g7a_PWrlLgF06fGbFwKq0xuv05q3bCRQVOKLNZdOusM2M5kI8v3JZShQs6_dXtkqFWDogI6CaBcPcSBi3xplLSV6ARwhiW6wiE1NvqU-41W2_8F4u9vbxTzIdfyedeMx8tzj5ExWjQ";

export default function AccountSettings({ user }) {
  const displayName = user?.fullName || "Marry Doe";
  const displayEmail = user?.email || "Marry@Gmail.Com";

  return (
    <div className="settings-screen">
      {/* Header */}
      <header className="settings-header">
        <h1 className="settings-heading">Account Settings</h1>
      </header>

      {/* Profile block */}
      <main className="settings-body">
        <div className="profile-row">
          {/* Avatar */}
          <div className="avatar-wrap">
            <img src={profilePic} alt={displayName} className="avatar-img" />
            <button className="avatar-edit" aria-label="Change photo">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </button>
          </div>

          {/* Name / email */}
          <div className="profile-info">
            <h2 className="profile-name">{displayName}</h2>
            <p className="profile-email">{displayEmail}</p>
          </div>
        </div>

        {/* Bio */}
        <p className="profile-bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>

        <hr className="divider-dashed" />
      </main>

      <footer className="settings-footer" />
    </div>
  );
}
