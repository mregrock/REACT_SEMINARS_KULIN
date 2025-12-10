import React, { useState, useRef } from 'react';
import axiosInstance from '../api/axiosInstance';

const AxiosCancelDemo = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  const fetchData = async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    setLoading(true);
    setError(null);

    try {
      const response = await axiosInstance.get('/users', {
        signal: abortControllerRef.current.signal,
      });
      setData(response.data);
    } catch (err) {
      if (err.name === 'CanceledError') {
        console.log('Request canceled');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const cancelRequest = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  return (
    <div>
      <h3>Axios Cancel Demo</h3>
      <button onClick={fetchData} disabled={loading}>Fetch Users (Axios)</button>
      <button onClick={cancelRequest} disabled={!loading}>Cancel Request</button>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {data && (
        <ul>
          {data.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AxiosCancelDemo;