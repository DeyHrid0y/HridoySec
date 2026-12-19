export default function ProfileVisual() {
  return (
    <div className="profile-frame" aria-label="Profile photo placeholder">
      <div className="profile-grid" />
      <div className="profile-placeholder">
        <span className="profile-initials">HD</span>
        <span className="profile-hint">ADD YOUR PHOTO</span>
      </div>
      <div className="profile-chip"><span className="pulse" /> Learning & building</div>
      <div className="profile-code"><span>const</span> focus = <b>"security";</b></div>
    </div>
  );
}
