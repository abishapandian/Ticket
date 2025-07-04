const Dashboard = ({ tickets }) => {
  const total = tickets.length;
  const open = tickets.filter(t => t.status === 'Open').length;
  const closed = tickets.filter(t => t.status === 'Closed').length;
  const pending = tickets.filter(t => t.status === 'Pending').length;

  const cardStyle = "bg-white rounded-xl shadow-md p-6 text-center";

  return (
<section className="bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4 py-32 h-fit  flex justify-center">
      <div className="max-w-5xl w-full">
        <h1 className="text-4xl font-extrabold text-center text-white mb-10">Ticket Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Tickets */}
          <div className={cardStyle}>
            <h2 className="text-lg font-semibold text-gray-600 mb-2">Total Tickets</h2>
            <p className="text-3xl font-bold text-blue-950">{total}</p>
          </div>

          {/* Open */}
          <div className={cardStyle}>
            <h2 className="text-lg font-semibold text-gray-600 mb-2">Open</h2>
            <p className="text-3xl font-bold text-green-600">{open}</p>
          </div>

          {/* Closed */}
          <div className={cardStyle}>
            <h2 className="text-lg font-semibold text-gray-600 mb-2">Closed</h2>
            <p className="text-3xl font-bold text-red-600">{closed}</p>
          </div>

          {/* Pending */}
          <div className={cardStyle}>
            <h2 className="text-lg font-semibold text-gray-600 mb-2">Pending</h2>
            <p className="text-3xl font-bold text-yellow-500">{pending}</p>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="mt-12  rounded-xl shadow-lg p-6 text-center">
          <p className="text-xl text-blue-900 font-medium">
            Welcome to the <span className="font-semibold">Ticket Management Admin Panel</span>.
            You can manage, review, and respond to tickets efficiently.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
