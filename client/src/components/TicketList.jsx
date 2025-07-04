import { Link } from 'react-router-dom';

const TicketList = ({ tickets, setTickets }) => {
  const deleteTicket = (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this ticket?');
    if (confirmDelete) {
      setTickets(tickets.filter(ticket => ticket.id !== id));
    }
  };

  return (
    <section className="bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4 py-10">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-7xl mx-auto overflow-x-auto">
        <h2 className="text-3xl font-extrabold text-blue-950 mb-8 text-center">All Tickets</h2>

        {tickets.length === 0 ? (
          <p className="text-center text-blue-800 font-medium">No tickets found.</p>
        ) : (
          <table className="w-full border border-gray-200 text-sm md:text-base">
            <thead>
              <tr className="bg-blue-800 text-white">
                <th className="p-3 border">ID</th>
                <th className="p-3 border">Subject</th>
                <th className="p-3 border">Category</th>
                <th className="p-3 border">Priority</th>
                <th className="p-3 border">Department</th>
                <th className="p-3 border">Message</th>
                <th className="p-3 border">Status</th>
                <th className="p-3 border">User</th>
                <th className="p-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(ticket => (
                <tr key={ticket.id} className="border hover:bg-gray-100 transition">
                  <td className="p-3 border">{ticket.id}</td>
                  <td className="p-3 border">{ticket.subject || ticket.title}</td>
                  <td className="p-3 border">{ticket.category}</td>
                  <td className="p-3 border">{ticket.priority}</td>
                  <td className="p-3 border">{ticket.department}</td>
                  <td className="p-3 border">{ticket.message}</td>
                  <td className="p-3 border">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold 
                        ${ticket.status === 'Open' ? 'bg-green-100 text-green-700' :
                          ticket.status === 'Closed' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'}`}
                    >
                      {ticket.status}
                    </span>
                  </td>
                  <td className="p-3 border">{ticket.user}</td>
                  <td className="p-3 border space-x-2 whitespace-nowrap">
                    <Link
                      to={`/tickets/${ticket.id}`}
                      className="text-blue-600 font-medium hover:underline"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => deleteTicket(ticket.id)}
                      className="text-red-600 font-medium hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default TicketList;
