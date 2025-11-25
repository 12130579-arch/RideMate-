import React from 'react';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';

import Home from './components/Home';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Booking from './components/Booking';
import MapPreview from './components/MapPreview';
import Profile from './components/Profile';
import History from './components/History';
import logo from './assets/logo.png';

function App() {
  return React.createElement(
    Router,
    null,
    React.createElement(
      'div',
      { className: 'app' },

      React.createElement(
        'header',
        { className: 'header' },
        React.createElement('img', {
          src: logo,
          alt: 'RideMate Logo',
          className: 'logo'
        }),
        React.createElement(
          'nav',
          { className: 'nav' },
          React.createElement(Link, { to: '/' }, 'Home'),
          React.createElement(Link, { to: '/services' }, 'Services'),
          React.createElement(Link, { to: '/booking' }, 'Booking'),
          React.createElement(Link, { to: '/history' }, 'History'),
          React.createElement(Link, { to: '/profile' }, 'Profile'),
          React.createElement(Link, { to: '/about' }, 'About')
        )
      ),

      React.createElement(
        Switch,
        null,
        React.createElement(Route, { exact: true, path: '/', component: Home }),
        React.createElement(Route, { path: '/about', component: About }),
        React.createElement(Route, { path: '/services', component: Services }),
        React.createElement(Route, { path: '/contact', component: Contact }),
        React.createElement(Route, { path: '/booking', component: Booking }),
        React.createElement(Route, { path: '/map', component: MapPreview }),
        React.createElement(Route, { path: '/profile', component: Profile }),
        React.createElement(Route, { path: '/history', component: History })
      ),

      React.createElement(
        'footer',
        { className: 'footer' },

        React.createElement(
          'div',
          { className: 'footer-container' },

          React.createElement(
            'div',
            { className: 'footer-brand' },'RideMate'
          ),


          React.createElement(
            'div',
            { className: 'footer-copy' },
            '© ' + new Date().getFullYear() + ' RideMate. All rights reserved.'
          )
        )
      )
    )
  );
}

export default App;
