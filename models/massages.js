import mongoose from 'mongoose';

const messagesSchema = new mongoose.Schema({
    userId : {type:String, required:true},
    username : String,
    content : String,
    createdAt:Date,
    updatedAt :Date
});

export const messages = mongoose.model( "messages",messagesSchema);
