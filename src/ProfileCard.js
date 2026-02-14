import React from 'react';
import './ProfileCard.css';
import ProfileStats from './ProfileStats';


function ProfileCard({ 
  avatar, 
  name, 
  role, 
  location, 
  bio = "Цей користувач вирішив залишити біографію в таємниці 🤫", 
  followers, 
  following, 
  twitterUrl, 
  githubUrl 
}) {
  return (
    <div className='profile-card'>
      <img src={avatar} alt={name} className='profile-avatar' />
      
      <h2 className='profile-name'>{name}</h2>
      <p className='profile-role'>💼 {role}</p>
      <p className='profile-location'>📍 {location}</p>
      <p className='profile-bio'>📝 {bio}</p>

      {/* Блок соціальних мереж */}
      <div className='social-links'>
        {twitterUrl && <a href={twitterUrl} target="_blank" rel="noreferrer">🐦 Twitter</a>}
        {githubUrl && <a href={githubUrl} target="_blank" rel="noreferrer">🐙 GitHub</a>}
      </div>

      <ProfileStats followers={followers} following={following} />

      <button className='follow-button'>Follow</button>
    </div>
  );
}

export default ProfileCard;