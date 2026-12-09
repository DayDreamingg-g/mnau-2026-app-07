const {MongoClient} = require('mongodb');
const client = new MongoClient(process.env.DB_URI || 'mongodb://127.0.0.1:27017');
async function findAllStudents(db) {
  return db.collection('students').find({}).toArray();
}
async function findFrontendStudents(db) {
  return db.collection('students').find({specialty:'Frontend'}).toArray();
}
async function updateSingleGroup(db) {
  return db.collection('groups').updateOne({name:'WEB-21'}, {$set:{curator:'Dr. Black'}});
}
async function updateStudentsAge(db) {
  return db.collection('students').updateMany({}, {$set:{age:20}});
}
async function deleteOneStudent(db) {
  return db.collection('students').deleteOne({name:'Ірина'});
}
async function dropCoursesCollection(db) {
  return db.collection('courses').drop();
}
async function run() {
  await client.connect();
  const db = client.db('student_db');
  const groups = db.collection('groups');
  const students = db.collection('students');
  await groups.updateOne({name:'WEB-21'}, {$setOnInsert:{curator:'Dr. Green'}}, {upsert:true});
  for (const [name,specialty,group] of [
    ['Олена','Frontend','WEB-21'],['Микола','Backend','WEB-21'],['Ірина','QA','QA-22']
  ]) {
    await students.updateOne({name,group}, {$set:{specialty}}, {upsert:true});
  }
  console.log(await findAllStudents(db), await findFrontendStudents(db));
  console.log('Групи:', (await updateSingleGroup(db)).modifiedCount);
  console.log('Вік:', (await updateStudentsAge(db)).modifiedCount);
  console.log('Видалено:', (await deleteOneStudent(db)).deletedCount);
  if (!(await db.listCollections({name:'courses'}).hasNext())) {
    await db.createCollection('courses');
    console.log('Тимчасову колекцію видалено:', await dropCoursesCollection(db));
  }
}
run().catch(e => {console.error(e.message); process.exitCode=1;}).finally(() => client.close());
