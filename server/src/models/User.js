import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      trim: true,
      minlength: [2, 'Username must be at least 2 characters long'],
      maxlength: [20, 'Username cannot exceed 20 characters']
    },
    status: {
      type: String,
      enum: ['online', 'offline'],
      default: 'offline'
    },
    socketId: {
      type: String,
      default: null
    },
    lastActiveAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// Index for presence updates and search
userSchema.index({ status: 1 });
userSchema.index({ socketId: 1 });

const User = mongoose.model('User', userSchema);
export default User;
