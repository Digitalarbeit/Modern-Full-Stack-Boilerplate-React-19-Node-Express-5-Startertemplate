import { useEffect, useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [data, setData] = useState({ name: '', email: '', phone: '', note: '' });

  const fetchData = async () => {
    const response = await axios.get('http://localhost:8000/contact');
    console.log(response.data);
    setData({
      name: response.data.name,
      email: response.data.email,
      phone: response.data.phone,
      note: response.data.note,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <section className="page-container">
      <div>
        <h1 className="text-2xl font-bold">Name: {data.name}</h1>
        <div>Email: {data.email}</div>
        <div>Phone: {data.phone}</div>
        <div>Note: {data.note}</div>
      </div>
    </section>
  );
};

export default Contact;
