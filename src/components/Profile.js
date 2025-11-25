import React from 'react';
function Profile(){
  return React.createElement('div',{className:'card'},
    React.createElement('h2',{className:'title'}, 'Profile'),
    React.createElement('p',null,'user profile.')
  );
}
export default Profile;
