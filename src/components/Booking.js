import React, { useState, useEffect } from 'react';
import MapPreview from './MapPreview';
import { calculatePrice } from '../components/utils/pricing';

function Booking(){
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [pickup,setPickup] = useState('');
  const [dropoff,setDropoff] = useState('');
  const [vehicle,setVehicle] = useState('Standard');
  const [date,setDate] = useState('');
  const [time,setTime] = useState('');
  const [message,setMessage] = useState(null);
  const [history,setHistory] = useState([]);

  useEffect(()=>{
    const raw = localStorage.getItem('ridemate_bookings');
    if(raw) setHistory(JSON.parse(raw));
  },[]);

  function validate(){
    if(!name.trim()) return 'Name required';
    if(!email.includes('@')) return 'Valid email required';
    if(!pickup.trim()||!dropoff.trim()) return 'Pickup and dropoff required';
    if(!date) return 'Choose a date';
    return null;
  }

  function handleSubmit(e){
    e && e.preventDefault && e.preventDefault();
    const err = validate();
    if(err){ setMessage({type:'error', text:err}); return; }
    const dist = Math.abs(pickup.length - dropoff.length);
    const price = calculatePrice(dist);
    const booking = {id:Date.now(), name, email, pickup, dropoff, vehicle, date, time, price};
    const next = [booking, ...history];
    localStorage.setItem('ridemate_bookings', JSON.stringify(next));
    setHistory(next);
    setMessage({type:'success', text:`Booking saved — estimate $${price.toFixed(2)}`});
    // clear minimal fields
    setPickup(''); setDropoff('');
  }

  return React.createElement('div',null,
    React.createElement('div',{className:'grid'},
      React.createElement('div',null,
        React.createElement('div',{className:'card'},
          React.createElement('h2',{className:'title'}, 'Booking'),
          React.createElement('form',{onSubmit:handleSubmit},
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Full name'),
              React.createElement('input',{className:'input', value:name, onChange:e=>setName(e.target.value)})
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Email'),
              React.createElement('input',{className:'input', value:email, onChange:e=>setEmail(e.target.value)})
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Pickup address'),
              React.createElement('input',{className:'input', value:pickup, onChange:e=>setPickup(e.target.value)})
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Dropoff address'),
              React.createElement('input',{className:'input', value:dropoff, onChange:e=>setDropoff(e.target.value)})
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Vehicle'),
              React.createElement('select',{className:'select', value:vehicle, onChange:e=>setVehicle(e.target.value)},
                React.createElement('option',null,'Standard'),
                React.createElement('option',null,'Premium'),
                React.createElement('option',null,'Shared'),
                React.createElement('option',null,'Airport')
              )
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Date'),
              React.createElement('input',{type:'date', className:'input', value:date, onChange:e=>setDate(e.target.value)})
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('label',{className:'label'}, 'Time'),
              React.createElement('input',{type:'time', className:'input', value:time, onChange:e=>setTime(e.target.value)})
            ),
            React.createElement('div',{className:'form-row'},
              React.createElement('button',{className:'button', type:'button', onClick:handleSubmit}, 'Save Booking')
            )
          ),
          message ? React.createElement('p',{className: message.type==='error'?'small':'small'}, message.text) : null
        )
      ),
      React.createElement('aside',{className:'card'},
        React.createElement('h3',{className:'title'}, 'Your bookings'),
        React.createElement('div',null,
          history.length ? history.map(b => React.createElement('div',{key:b.id, className:'booking-item'},
            React.createElement('div',null, React.createElement('strong',null,b.name),' — $'+b.price.toFixed(2)),
            React.createElement('div',null, b.pickup + ' → ' + b.dropoff),
            React.createElement('div',null, b.date + ' ' + b.time)
          )) : React.createElement('p',null,'No bookings yet')
        )
      )
    ),
    React.createElement('div',{className:'card', style:{marginTop:12}},
      React.createElement('h3',{className:'title'}, 'Map'),
      React.createElement(MapPreview,{pickup:pickup, dropoff:dropoff})
    )
  );
}
export default Booking;
