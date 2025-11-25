import React from 'react';
function Contact(){
  return React.createElement('div',{className:'card'},
    React.createElement('h2',{className:'title'}, 'Contact'),
    React.createElement('p',null,'Email us at support@ridemate.org')
  );
}
export default Contact;
