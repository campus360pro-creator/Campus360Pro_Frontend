import './style.scss';

export default function ProfileCard({ title, variant = 'default', children, editButton }) {
  return (
    <div className="profile-card">
      <div className="profile-card__header">
        <h3 className="profile-card__title">{title}</h3>
        {editButton}
      </div>
      <div className="profile-card__content">{children}</div>
    </div>
  );
}

