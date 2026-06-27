import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Room name is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Room name must be at least 2 characters long'],
      maxlength: [30, 'Room name cannot exceed 30 characters']
    },
    description: {
      type: String,
      default: '',
      maxlength: [100, 'Description cannot exceed 100 characters']
    },
    isPrivate: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const Room = mongoose.model('Room', roomSchema);
export default Room;
