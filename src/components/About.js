import React from 'react';

function About() {
  return React.createElement(
    'div',
    { className: 'card' },

    React.createElement('h2', { className: 'title' }, 'About RideMate'),

    React.createElement(
      'p',
      { className: 'lead' },
      'RideMate is a smart and modern booking platform designed to make transportation faster, easier, and more reliable. Our mission is to deliver a seamless experience for users who want convenient and efficient mobility services.'
    ),

    React.createElement(
      'p',
      { className: 'lead' },
      'With real-time tracking, optimized routes, and a user-friendly interface, RideMate ensures every journey is comfortable and stress-free. We are committed to innovation, safety, and customer satisfaction.'
    )
  );
}

export default About;
