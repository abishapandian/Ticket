import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Dashboard from './components/Dashboard';
import TicketList from './components/TicketList';
import TicketForm from './components/TicketForm';
import TicketDetails from './components/TicketDetails';
import Profile from './components/Profile';
import Register from './components/Register';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import PrivateRoute from './components/PrivateRoute';

function App() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [tickets, setTickets] = useState([]);

  return (
    <Router>
      <AppContent
        users={users}
        setUsers={setUsers}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        tickets={tickets}
        setTickets={setTickets}
      />
    </Router>
  );
}

function AppContent({ users, setUsers, currentUser, setCurrentUser, tickets, setTickets }) {
  const location = window.location.pathname;
  const isAuthPage = location === '/login' || location === '/register';

  return (
    <div className="flex">
      {/* Sidebar only shown if user is logged in */}
      {currentUser && <Sidebar />}
      
      <div className="flex-1 p-5">
        <Routes>
          {/* Public Routes */}
          <Route path="/register" element={<Register setUsers={setUsers} />} />
          <Route path="/login" element={<Login users={users} setCurrentUser={setCurrentUser} />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <PrivateRoute currentUser={currentUser}>
                <Dashboard tickets={tickets} />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute currentUser={currentUser}>
                <Profile currentUser={currentUser} setCurrentUser={setCurrentUser} />
              </PrivateRoute>
            }
          />
          <Route
            path="/tickets"
            element={
              <PrivateRoute currentUser={currentUser}>
                <TicketList tickets={tickets} setTickets={setTickets} />
              </PrivateRoute>
            }
          />
          <Route
            path="/tickets/new"
            element={
              <PrivateRoute currentUser={currentUser}>
                <TicketForm tickets={tickets} setTickets={setTickets} currentUser={currentUser} />
              </PrivateRoute>
            }
          />
          <Route
            path="/tickets/:id"
            element={
              <PrivateRoute currentUser={currentUser}>
                <TicketDetails tickets={tickets} setTickets={setTickets} />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
