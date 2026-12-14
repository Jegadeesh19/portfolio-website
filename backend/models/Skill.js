import mongoose from 'mongoose';

export const SKILL_CATEGORIES = [
  'Programming',
  'Frontend',
  'Backend',
  'Networking',
  'Cybersecurity',
  'Tools',
];

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: 60,
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: SKILL_CATEGORIES,
    },
    proficiency: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },
    levelLabel: {
      type: String,
      trim: true,
      maxlength: 40,
      default: '',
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

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
