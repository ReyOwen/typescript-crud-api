import config from '../../config.json';
import { Sequelize } from 'sequelize';
import { model as userModel } from '../users/user.model';

const { host, port, user, password, database } = config.database;

export const db: any = {};

export async function initialize() {
    const sequelize = new Sequelize('typescript_crud_db', 'root', '', {
        host: 'localhost',
        dialect: 'mysql',
        port: 3307, // Ensure this is 3307 if you changed XAMPP to 3307
    });

    db.User = userModel(sequelize);

    // sync all models with database
    await sequelize.sync();
}