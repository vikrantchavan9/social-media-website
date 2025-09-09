import React, { useEffect, useState } from "react";

const FriendshipManagement = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch("/api/friendships")
      .then(res => res.json())
      .then(data => setRequests(data));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Friend Requests</h2>
      {requests.map(req => (
        <div key={req.id} className="bg-white shadow p-4 rounded-xl mb-2 flex justify-between">
          <span>{req.from} → {req.to}</span>
          <span>Status: {req.status}</span>
        </div>
      ))}
    </div>
  );
};

export default FriendshipManagement;
