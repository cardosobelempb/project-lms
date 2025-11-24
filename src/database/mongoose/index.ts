import mongoose from 'mongoose';

export async function dbConnection() {
  try {
    const conn = await mongoose.connect(String(process.env.MONGODB_CONNECTION_STRING));
    console.log('Connect success.')
    return conn;
  } catch (error) {
    console.log(error)
  }
  
}
