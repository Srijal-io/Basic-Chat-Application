import mongoose from 'mongoose';
import Room from '../models/Room.js';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/chat_app');
    console.log(`[+] MongoDB Connected: ${conn.connection.host}`);

    // Seed default room "General" if none exist
    const roomCount = await Room.countDocuments();
    if (roomCount === 0) {
      const defaultRoom = new Room({
        name: 'General',
        description: 'Default public channel'
      });
      await defaultRoom.save();
      console.log('[+] Seeded default room "General" successfully');
    }
  } catch (error) {
    console.error(`[X] MongoDB connection/seeding error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
