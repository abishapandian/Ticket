import { useNavigate } from 'react-router-dom';

const Profile = ({ currentUser, setCurrentUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setCurrentUser(null);
    navigate('/login');
  };

  return (
    <section className="h-fit flex items-center justify-center bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4 py-40">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-center">
        <h2 className="text-3xl font-extrabold text-blue-950 mb-6">Your Profile</h2>
        <p className="text-lg mb-4"><strong>Name:</strong> {currentUser?.name}</p>
        <p className="text-lg mb-6"><strong>Email:</strong> {currentUser?.email}</p>
        <button onClick={handleLogout} className="bg-red-600 text-white py-2 px-6 rounded hover:bg-red-500 transition">Logout</button>
      </div>
    </section>
  );
};

export default Profile;
