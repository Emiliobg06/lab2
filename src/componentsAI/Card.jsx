import React from 'react';

// Reusable card component for a team: shows the displayName and first logo
export const Card = ({ team }) => {
  const name = team?.displayName || 'Unknown';
  const logo = team?.logos?.[0]?.href;

  return (
    <section style={{ textAlign: 'center' }}>
      <h2 className="text-capitalize">{name}</h2>
      {logo && <img src={logo} alt={name} width={100} />}
    </section>
  );
}