import { useEffect, useState } from 'react';
import axios from 'axios';
import { Routes, Route } from 'react-router-dom';

const Home = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    const response = await axios.get('http://localhost:8000/api');
    setData(response.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <section className="page-container">
        <h1 className="text-3xl mb-4">Hello World</h1>
        <p>You have these data</p>
        {data}
      </section>
    </>
  );
};

export default Home;
