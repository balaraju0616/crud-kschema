import chalk from"chalk/index.js";
import{createRecord,readAllRecords,updateRecord,deleteRecord,searchByName}from"./src/crud.js";

const command=process.argv[2];

if(command==="create"){
  const name=process.argv[3];
  const age=process.argv[4];

  if(!name||!age){
    console.log(chalk.yellow("\nUsage:node index.js create<name><age>\n"));
  }else{
    createRecord(name,age);
  }

}else if(command==="read"){
  readAllRecords();

}else if(command==="update"){
  const id=process.argv[3];
  const newName=process.argv[4];
  const newAge=process.argv[5];

  if(!id||!newName||!newAge){
    console.log(chalk.yellow("\nUsage:node index.js update<id><name><age>\n"));
  }else{
    updateRecord(id,newName,newAge);
  }

}else if(command==="delete"){
  const id=process.argv[3];

  if(!id){
    console.log(chalk.yellow("\nUsage:node index.js delete<id>\n"));
  }else{
    deleteRecord(id);
  }

}else if(command==="search"){
  const name=process.argv[3];

  if(!name){
    console.log(chalk.yellow("\nUsage:node index.js search<name>\n"));
  }else{
    searchByName(name);
  }

}else{
  console.log(chalk.bold("\nkchema CRUD App-Available Commands:\n"));
  console.log(chalk.cyan("node index.js create<name><age>")+"->Add new record");
  console.log(chalk.cyan("node index.js read")+"->Show all records");
  console.log(chalk.cyan("node index.js update<id><name><age>")+"->Edit a record");
  console.log(chalk.cyan("node index.js delete<id>")+"->Remove a record");
  console.log(chalk.cyan("node index.js search<name>")+"->Search by name\n");
}