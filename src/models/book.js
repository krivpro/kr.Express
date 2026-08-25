import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 20,
  },
  author: {
    type: String,
    required: true,
    minlength: 2,
    maxlength: 20,
  },
  year: {
    type: Number,
    required: true,
  },
});

bookSchema.set('toJSON', {
  versionKey: false,
  transform(_doc, ret) {
    ret.id = String(ret._id);
    delete ret._id;
    return ret;
  },
});

export default mongoose.model('book', bookSchema);
