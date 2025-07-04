import { useParams, useNavigate } from 'react-router-dom';

const TicketDetails = ({ tickets, setTickets }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const ticketIndex = tickets.findIndex(t => t.id === id);
  const ticket = tickets[ticketIndex];

  const statusOptions = ['Open', 'Pending', 'Closed'];

  const handleStatusChange = (e) => {
    const updatedTickets = [...tickets];
    updatedTickets[ticketIndex] = { ...ticket, status: e.target.value };
    setTickets(updatedTickets);
  };

  if (!ticket) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <h2 className="text-2xl font-bold text-red-600">Ticket not found</h2>
          <button
            onClick={() => navigate('/tickets')}
            className="mt-4 px-6 py-2 bg-blue-950 text-white rounded-md hover:bg-blue-700 transition"
          >
            Back to Tickets
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4">
      <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-3xl w-full">
        <h2 className="text-3xl font-extrabold text-blue-950 mb-8 text-center">Ticket Details</h2>

        <div className="space-y-4 text-blue-900">
          <p><strong>ID:</strong> {ticket.id}</p>
          <p><strong>Subject:</strong> {ticket.subject}</p>
          <p><strong>Category:</strong> {ticket.category}</p>
          <p><strong>Priority:</strong> {ticket.priority}</p>
          <p><strong>Department:</strong> {ticket.department}</p>
          <p><strong>Message:</strong> {ticket.message}</p>

          <div>
            <label className="block font-semibold mb-1">Status:</label>
            <select
              value={ticket.status}
              onChange={handleStatusChange}
              className="border border-blue-500 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <p><strong>User:</strong> {ticket.user}</p>
        </div>

        <div className="mt-8 text-right">
          <button
            onClick={() => navigate('/tickets')}
            className="bg-blue-950 text-white rounded-md px-6 py-2 hover:bg-blue-700 transition"
          >
            Back to Tickets
          </button>
        </div>
      </div>
    </section>
  );
};

export default TicketDetails;
