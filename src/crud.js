import chalk from"chalk/index.js";
import{kschema}from"./setup.js";

const TABLE="people";

export function createRecord(name,age){
  try{
    const result=kschema.table(TABLE).mutate.insertWithChecks({
      name:name.trim(),
      age:Number(age)
    });

    console.log(chalk.green("\nRecord created!"));
    console.log(chalk.cyan(`ID:${result.pk}`));
    console.log(chalk.cyan(`Name:${result.name}`));
    console.log(chalk.cyan(`Age:${result.age}\n`));

  }catch(err){
    console.log(chalk.red(`\nFailed:${err.message}\n`));
  }
}

export function readAllRecords(){
  const data=kschema.table(TABLE).query.findAll();

  if(!data||data.length===0){
    console.log(chalk.yellow("\nNo records found.Use create to add some.\n"));
    return;
  }

  console.log(chalk.bold("\nAll Records:"));
  console.log(chalk.gray("-".repeat(50)));

  for(const person of data){
    console.log(chalk.white(`ID:${chalk.gray(person.pk)}|Name:${chalk.cyan(person.name)}|Age:${chalk.cyan(person.age)}`));
  }

  console.log(chalk.gray("-".repeat(50)));

  const total=kschema.table(TABLE).query.aggregate.count();
  console.log(chalk.gray(`Total:${total}record(s)\n`));
}

export function updateRecord(id,newName,newAge){
  try{
    const existing=kschema.table(TABLE).query.findByPk(Number(id));

    if(!existing){
      console.log(chalk.red(`\nNo record found with ID:${id}\n`));
      return;
    }

    const result=kschema.table(TABLE).mutate.updateWithChecks(Number(id),{
      name:newName.trim(),
      age:Number(newAge)
    });

    console.log(chalk.green("\nRecord updated!"));
    console.log(chalk.cyan(`Name:${result.name}`));
    console.log(chalk.cyan(`Age:${result.age}\n`));

  }catch(err){
    console.log(chalk.red(`\nFailed:${err.message}\n`));
  }
}

export function deleteRecord(id){
  try{
    const existing=kschema.table(TABLE).query.findByPk(Number(id));

    if(!existing){
      console.log(chalk.red(`\nNo record found with ID:${id}\n`));
      return;
    }

    kschema.table(TABLE).mutate.deleteWithChecks(Number(id));

    console.log(chalk.green(`\nDeleted:${existing.name}(Age:${existing.age})\n`));

  }catch(err){
    console.log(chalk.red(`\nFailed:${err.message}\n`));
  }
}

export function searchByName(name){
  const results=kschema.table(TABLE).query.filterByColumns({
    name:name.trim()
  });

  if(!results||results.length===0){
    console.log(chalk.yellow(`\nNo records found with name:"${name}"\n`));
    return;
  }

  console.log(chalk.bold(`\nResults for"${name}":`));
  console.log(chalk.gray("-".repeat(50)));

  for(const person of results){
    console.log(chalk.white(`ID:${chalk.gray(person.pk)}|Name:${chalk.cyan(person.name)}|Age:${chalk.cyan(person.age)}`));
  }

  console.log(chalk.gray("-".repeat(50)+"\n"));
}