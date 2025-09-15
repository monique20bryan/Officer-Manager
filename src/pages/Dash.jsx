import React from 'react';
import TopNavbar from '../components/TopNavbar';
import MissionCard from '../components/missionCard';
import WorldCard from '../components/WorldMap';
import ActiveCard from '../components/ActiveCard';

function Dash() {
  return (
    <>
      <header>
        <TopNavbar/>
      </header>
      <main>
        <MissionCard/>
        <WorldCard/>
        <ActiveCard/>
      </main>
    </>
  );
}

export default Dash;
