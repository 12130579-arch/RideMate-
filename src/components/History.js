import React from 'react';
function History(){
  const raw = localStorage.getItem('ridemate_bookings');
  const items = raw ? JSON.parse(raw) : [];
  return React.createElement('div',{className:'card'},
    React.createElement('h2',{className:'title'}, 'Booking History'),
    items.length ? items.map(b=> React.createElement('div',{key:b.id, className:'booking-item'}, React.createElement('div',null,b.name+' — $'+b.price.toFixed(2)), React.createElement('div',null,b.pickup+' → '+b.dropoff), React.createElement('div',null,b.date+' '+b.time))) : React.createElement('p',null,'No history found')
  );
}
export default History;
