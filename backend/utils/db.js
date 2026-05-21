import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('mongodb connected successfully');
        
        // Drop the problematic adharcard index if it exists
        try {
            const db = mongoose.connection.db;
            const usersCollection = db.collection('users');
            await usersCollection.dropIndex('adharcard_1');
            console.log('Dropped adharcard index');
        } catch (indexError) {
            // Index may not exist, which is fine
        }
    } catch (error) {
        console.log(error);
    }
}
export default connectDB;