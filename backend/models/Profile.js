import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'primary',
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    shortName: {
      type: String,
      trim: true,
      default: 'Jegadeesh',
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    headline: {
      type: String,
      required: true,
      trim: true,
    },
    typingRoles: {
      type: [String],
      default: [],
    },
    shortIntro: {
      type: String,
      trim: true,
      default: '',
    },
    aboutMe: {
      type: String,
      required: true,
      trim: true,
    },
    profileImage: {
      type: String,
      default: '',
    },
    resumeFile: {
      filename: { type: String, default: '' },
      originalName: { type: String, default: '' },
      url: { type: String, default: '' },
      size: { type: Number, default: 0 },
      updatedAt: { type: Date },
    },
    contact: {
      email: { type: String, trim: true, default: '' },
      phone: { type: String, trim: true, default: '' },
      location: { type: String, trim: true, default: '' },
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      website: { type: String, trim: true, default: '' },
    },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
