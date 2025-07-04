import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TicketForm = ({ tickets, setTickets, currentUser }) => {
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('');
  const [department, setDepartment] = useState('');
  const [message, setMessage] = useState('');

  const [showCategory, setShowCategory] = useState(false);
  const [showPriority, setShowPriority] = useState(false);
  const [showDepartment, setShowDepartment] = useState(false);

  const navigate = useNavigate();

  const categories = [
    "IT & Technical Support",
    "HR & Payroll",
    "Admin & Facility",
    "Infrastructure / Network",
    "Security & Compliance"
  ];

  const priorities = ["High", "Medium", "Low"];

  const departments = [
    "Web Development",
    "Graphic Design",
    "SEO",
    "Content Writing",
    "HR",
    "Admin",
    "Finance",
    "Operations"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject || !category || !priority || !department || !message) {
      alert('All fields are required.');
      return;
    }

    const newTicket = {
      id: (tickets.length + 1).toString(),
      subject,
      category,
      priority,
      department,
      message,
      user: currentUser?.email || 'anonymous',
      status: 'Open',
    };

    setTickets([...tickets, newTicket]);
    alert('Ticket created successfully!');
    navigate('/tickets');

    setSubject('');
    setCategory('');
    setPriority('');
    setDepartment('');
    setMessage('');
  };

  return (
    <section className="h-fit p-10 flex justify-center items-center bg-gradient-to-r from-blue-950 to-[#00B1B9] px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-2xl">
        <h2 className="text-3xl font-extrabold text-blue-950 mb-8 text-center">Create New Ticket</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Subject */}
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">Subject *</label>
            <input
              type="text"
              placeholder="Enter subject"
              className="w-full border border-gray-300 rounded-lg px-4 h-10 focus:border-blue-600 focus:outline-none"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          {/* Dropdown Fields */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Category */}
            <div className="relative">
              <label className="block text-sm font-medium text-blue-900 mb-1">Category *</label>
              <input
                readOnly
                placeholder="Select category"
                value={category}
                onClick={() => setShowCategory(!showCategory)}
                className="w-full border border-gray-300 rounded-lg px-4 h-10 focus:border-blue-600 focus:outline-none cursor-pointer"
              />
              {showCategory && (
                <div className="absolute z-10 w-full bg-white border rounded-md shadow-lg">
                  {categories.map((item, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                      onClick={() => {
                        setCategory(item);
                        setShowCategory(false);
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Priority */}
            <div className="relative">
              <label className="block text-sm font-medium text-blue-900 mb-1">Priority *</label>
              <input
                readOnly
                placeholder="Select priority"
                value={priority}
                onClick={() => setShowPriority(!showPriority)}
                className="w-full border border-gray-300 rounded-lg px-4 h-10 focus:border-blue-600 focus:outline-none cursor-pointer"
              />
              {showPriority && (
                <div className="absolute z-10 w-full bg-white border rounded-md shadow-lg">
                  {priorities.map((item, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                      onClick={() => {
                        setPriority(item);
                        setShowPriority(false);
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Department */}
            <div className="relative">
              <label className="block text-sm font-medium text-blue-900 mb-1">Department *</label>
              <input
                readOnly
                placeholder="Select department"
                value={department}
                onClick={() => setShowDepartment(!showDepartment)}
                className="w-full border border-gray-300 rounded-lg px-4 h-10 focus:border-blue-600 focus:outline-none cursor-pointer"
              />
              {showDepartment && (
                <div className="absolute z-10 w-full bg-white border rounded-md shadow-lg">
                  {departments.map((item, index) => (
                    <div
                      key={index}
                      className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                      onClick={() => {
                        setDepartment(item);
                        setShowDepartment(false);
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-blue-900 mb-1">Message *</label>
            <textarea
              placeholder="Describe the issue"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 min-h-[100px] focus:border-blue-600 focus:outline-none"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('/tickets')}
              className="border border-blue-950 text-blue-950 rounded-md px-6 py-2 hover:bg-blue-950 hover:text-white transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-950 text-white rounded-md px-6 py-2 hover:bg-blue-700 transition"
            >
              Create Ticket
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default TicketForm;
