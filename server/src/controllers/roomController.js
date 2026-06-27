import Room from '../models/Room.js';

export const createRoom = async (req, res) => {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ error: 'Room name is required' });
  }

  try {
    const existingRoom = await Room.findOne({ name });
    if (existingRoom) {
      return res.status(400).json({ error: 'Room with this name already exists' });
    }

    const room = new Room({ name, description });
    await room.save();

    res.status(201).json({ success: true, data: room });
  } catch (error) {
    res.status(500).json({ error: 'Server error while creating room', details: error.message });
  }
};

export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ name: 1 });
    res.status(200).json({ success: true, data: rooms });
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching rooms', details: error.message });
  }
};
