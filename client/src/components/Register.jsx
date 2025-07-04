import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = ({ setUsers }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const newUser = { name, email, password };
    setUsers(prev => [...prev, newUser]);
    alert('Registration successful!');
    navigate('/login');
  };

  return (
    <section className="min-h-screen flex items-center font-serif justify-center bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-blue-950 mb-6 text-center">Register</h2>
        <form onSubmit={handleRegister} className="space-y-5">
          <input className="border-0 border-b-2 border-l-2  border-blue-500 placeholder-black font-serif
                                       focus:outline-none bg-transparent rounded-sm w-96 h-10 px-4" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required />
          <input className="border-0 border-b-2 border-l-2  border-blue-500 placeholder-black font-serif
                                       focus:outline-none bg-transparent rounded-sm w-96 h-10 px-4" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input className="border-0 border-b-2 border-l-2  border-blue-500 placeholder-black font-serif
                                       focus:outline-none bg-transparent rounded-sm w-96 h-10 px-4" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="w-full bg-blue-950 text-white py-2 rounded hover:bg-blue-700 transition">Register</button>
        </form>
      </div>
    </section>
  );
};

export default Register;
