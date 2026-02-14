import React from 'react';

function ProfileStats({ followers, following }) {
  return (
    <div className='profile-stats'>
      <div className='stat'>
        <span className='stat-number'>{followers}</span>
        <span className='stat-label'>Followers</span>
      </div>
      <div className='stat'>
        <span className='stat-number'>{following}</span>
        <span className='stat-label'>Following</span>
      </div>
    </div>
  );
}

export default ProfileStats;