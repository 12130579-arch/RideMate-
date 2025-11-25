import React, { useRef, useEffect } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function geocodeMock(text){
  if(!text) return null;
  let n=0; for(let i=0;i<text.length;i++){n = (n*31 + text.charCodeAt(i))>>>0;}
  const lat = 33.8 + (n % 1000)/1000 * 0.6; 
  const lng = 35.4 + (n % 700)/700 * 0.6;
  return [lat, lng];
}

function MapPreview(props){
  const mapRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(()=>{
    if(!containerRef.current) return;
    if(mapRef.current) mapRef.current.remove();

    const map = L.map(containerRef.current, {center:[33.9,35.5], zoom:12, zoomControl:true, attributionControl:false});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);
    mapRef.current = map;
    return ()=>{ if(mapRef.current) mapRef.current.remove(); }
  },[]);

  useEffect(()=>{
    if(!mapRef.current) return;
    mapRef.current.eachLayer(layer=>{ if(layer && layer.options && layer.options.pane==='overlayPane') { mapRef.current.removeLayer(layer); }});
    const markers = [];
    const p = geocodeMock(props.pickup || '');
    const d = geocodeMock(props.dropoff || '');
    if(p){ markers.push(L.marker(p).bindPopup('Pickup')); }
    if(d){ markers.push(L.marker(d).bindPopup('Dropoff')); }
    const grp = L.featureGroup(markers.map(m=>{ m.addTo(mapRef.current); return m; }));
    if(markers.length) mapRef.current.fitBounds(grp.getBounds().pad(0.5));
  }, [props.pickup, props.dropoff]);

  return React.createElement('div',{className:'map-container'}, React.createElement('div',{ref:containerRef, style:{height:'320px'}}));
}
export default MapPreview;
