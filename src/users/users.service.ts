import { db } from '../_helpers/db';

export async function getAll() {
    return await db.User.findAll();
}