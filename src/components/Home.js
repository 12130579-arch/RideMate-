import React from 'react';
import MapPreview from './MapPreview';

function Home(){
  return React.createElement('div',null,
    React.createElement('div',{className:'grid'},
      React.createElement('div',null,
        React.createElement('div',{className:'card'},
          React.createElement('h2',{className:'title'}, 'Welcome to RideMate'),
          React.createElement('p',{className:'lead'}, 'Book rides quickly, see estimates, and preview on a live map.'),
          React.createElement('div',null,
            React.createElement('a',{href:'/booking', className:'button'}, 'Start Booking')
          )
        ),
        React.createElement('div',{className:'card'},
          React.createElement('h3',{className:'title'}, 'Why RideMate?'),
          React.createElement('ul',null,
            React.createElement('li',null,'Clean'),
            React.createElement('li',null,'Deterministic'),
            React.createElement('li',null,'Client-side booking storage')
          )
        )
      ),
      React.createElement('aside',{className:'card'},
        React.createElement('h3',{className:'title'}, 'Map Preview'),
        React.createElement(MapPreview)
      )
    )
  );
}
export default Home;
