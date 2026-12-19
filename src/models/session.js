import { Schema, model } from 'mongoose';

const sessionSchema = new Schema({});

export const SessionModel = model('session', sessionSchema);