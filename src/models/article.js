import { Schema, model } from 'mongoose';
import './user.js';
import './category.js';


const articleSchema = new Schema({
    img: {
        type: String,
        default: "",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    article : {
      type: String,
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    rate: {
       type: Number,
       default: 0,
    },
    ownerId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: String,
      default: () => new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Kyiv' }),
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);


articleSchema.index({ category: 1, rate: -1, date: -1, _id: -1 });
articleSchema.index({ ownerId: 1, date: -1, _id: -1 });

export const ArticleModel = model('Article', articleSchema);
