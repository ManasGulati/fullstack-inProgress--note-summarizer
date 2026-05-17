import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/collab_notes';

  console.log('Connecting to MongoDB', uri);
  await mongoose.connect(uri, { dbName: 'collab_notes' });

  console.log('MongoDB connected');
}
