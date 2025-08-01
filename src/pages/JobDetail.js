import React from 'react';
import { useParams } from 'react-router-dom';

const JobDetail = () => {
  const { id } = useParams();
  
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center' }}>
      <h1>Job Details</h1>
      <p>Job ID: {id}</p>
      <p>Detailed job information will be here</p>
    </div>
  );
};

export default JobDetail;