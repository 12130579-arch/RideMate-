import React from 'react';
function Services(){
  const items = [
    ['Standard','Affordable everyday rides'],
    ['Premium','Comfort for longer trips'],
    ['Shared','Shared rides to save money'],
    ['Airport','Reliable airport transfers']
  ];
  return React.createElement('div',null,
    React.createElement('h1',{className:'title'}, 'Services'),
    React.createElement('div',{className:'list'},
      items.map(i => React.createElement('div',{key:i[0], className:'card'}, 
      React.createElement('h2',null,i[0]), 
      React.createElement('p',null,i[1])))
    )
  );
}
export default Services;
