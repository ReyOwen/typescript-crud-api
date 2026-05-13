import express from 'express';
import * as userService from './users.service';

const router = express.Router();

// routes
router.get('/', getAll);

export default router;

function getAll(req: any, res: any, next: any) {
    userService.getAll()
        .then(users => res.json(users))
        .catch(next);
}