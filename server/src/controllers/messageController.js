import Message from '../models/Message.js';

export const getMessagesByRoom = async (req, res) => {
  const { roomId } = req.params;
  const limit = parseInt(req.query.limit) || 50;
  const before = req.query.before; // ISO date string cursor for pagination

  if (!roomId) {
    return res.status(400).json({ error: 'Room ID parameter is required' });
  }

  try {
    const query = { roomId };
    if (before) {
      query.createdAt = { $lt: new Date(before) };
    }

    // Retrieve newest messages first for the requested limit
    const messages = await Message.find(query)
      .sort({ createdAt: -1 })
      .limit(limit);

    // Reverse them to return in chronological order (oldest first) to the client
    res.status(200).json({ success: true, data: messages.reverse() });
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching messages', details: error.message });
  }
};
