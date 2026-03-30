//src/_helpers/db.ts
import config from '../../config.json';
import mysql from 'mysql2/promise';
import {Sequelize} from 'sequelize';

//→ Defines the shape of our db object
export interface Database{
    User: any; //We'll type this properly after creating the model
}

//Type assertion for initial empty object
export const db : Database = {} as Database;

//Promise<void> → Explicit return type for async function
export async function initialize(): Promise<void>{
    const {host, port, user, password, database} = config.database;

    //Create database if it doesn't exist
    const connection = await mysql.createConnection({host, port, user, password});
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
    await connection.end();

    //Connect to database with Sequelize
    const sequelize = new Sequelize(database, user, password,{
        host: host,
        dialect:'mysql',
        logging: false
    });
    
    //Initialize models
    const {default: userModel} = await import('../users/user.model');
    db.User = userModel(sequelize);

    //Sync all models with database
    await sequelize.sync({alter: true});

    console.log('Database initialized and models synced');
}