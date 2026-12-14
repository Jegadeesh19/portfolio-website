import mongoose from 'mongoose';

export const TIMELINE_TYPES = [
  'Education',
  'Experience',
  'Training',
  'Achievement',
];

const timelineItemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: TIMELINE_TYPES,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: 140,
    },
    organization: {
      type: String,
      required: [true, 'Organization / Institution is required'],
      trim: true,
      maxlength: 140,
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    period: {
      type: String,
      trim: true,
      default: '',
    },
    scoreOrGrade: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const TimelineItem = mongoose.model('TimelineItem', timelineItemSchema);
export default TimelineItem;
