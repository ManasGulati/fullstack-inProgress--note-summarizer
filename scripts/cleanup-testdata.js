const { MongoClient, ObjectId } = require('mongodb');

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/collab_notes';
  const client = new MongoClient(uri);
  await client.connect();
  console.log('Connected to DB');
  const db = client.db();

  // Find users matching test patterns
  const users = await db.collection('users').find({ email: { $regex: 'agentuser\\+|test\\+agent|test\\+|qa\\+', $options: 'i' } }).toArray();
  if (users.length === 0) {
    console.log('No test users found');
  }
  for (const u of users) {
    console.log('Removing user', u.email);
    await db.collection('notes').deleteMany({ userId: u._id });
    await db.collection('aioutputs').deleteMany({ userId: u._id });
    await db.collection('users').deleteOne({ _id: u._id });
  }

  console.log('Cleanup done');
  await client.close();
}

main().catch((e) => { console.error(e); process.exit(1); });

main().catch((e) => { console.error(e); process.exit(1); });
