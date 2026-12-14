import fs from 'fs';
import path from 'path';
import Profile from '../models/Profile.js';
import { RESUME_DIR } from '../middleware/uploadMiddleware.js';
import { generateDefaultResumePdf } from '../utils/resumeGenerator.js';
import { seedInitialPortfolioData } from '../utils/seedData.js';

export const getProfile = async (_req, res, next) => {
  try {
    let profile = await Profile.findOne({ key: 'primary' });
    if (!profile) {
      await seedInitialPortfolioData();
      profile = await Profile.findOne({ key: 'primary' });
    }
    res.json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const {
      name,
      shortName,
      role,
      headline,
      typingRoles,
      shortIntro,
      aboutMe,
      profileImage,
      contact,
    } = req.body;

    let profile = await Profile.findOne({ key: 'primary' });
    if (!profile) {
      await seedInitialPortfolioData();
      profile = await Profile.findOne({ key: 'primary' });
    }

    if (name !== undefined) profile.name = name;
    if (shortName !== undefined) profile.shortName = shortName;
    if (role !== undefined) profile.role = role;
    if (headline !== undefined) profile.headline = headline;
    if (Array.isArray(typingRoles)) profile.typingRoles = typingRoles;
    if (shortIntro !== undefined) profile.shortIntro = shortIntro;
    if (aboutMe !== undefined) profile.aboutMe = aboutMe;
    if (profileImage !== undefined) profile.profileImage = profileImage;
    if (contact && typeof contact === 'object') {
      profile.contact = {
        ...profile.contact.toObject(),
        ...contact,
      };
    }

    await profile.save();
    res.json({
      success: true,
      message: 'Profile updated successfully.',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file uploaded.',
      });
    }

    const profile = await Profile.findOne({ key: 'primary' });
    if (!profile) {
      return res.status(404).json({ success: false, message: 'Profile not found.' });
    }

    profile.profileImage = `/uploads/images/${req.file.filename}`;
    await profile.save();

    res.json({
      success: true,
      message: 'Profile image updated.',
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

export const uploadResumeFile = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please attach a PDF file.',
      });
    }

    let profile = await Profile.findOne({ key: 'primary' });
    if (!profile) {
      await seedInitialPortfolioData();
      profile = await Profile.findOne({ key: 'primary' });
    }

    const previousFilename = profile.resumeFile?.filename;
    if (previousFilename && previousFilename !== req.file.filename) {
      const oldPath = path.join(RESUME_DIR, previousFilename);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
      }
    }

    profile.resumeFile = {
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/uploads/resumes/${req.file.filename}`,
      size: req.file.size,
      updatedAt: new Date(),
    };

    await profile.save();

    res.json({
      success: true,
      message: 'Resume PDF updated successfully.',
      data: profile.resumeFile,
    });
  } catch (error) {
    next(error);
  }
};

export const downloadResume = async (_req, res, next) => {
  try {
    let profile = await Profile.findOne({ key: 'primary' });
    if (!profile) {
      await seedInitialPortfolioData();
      profile = await Profile.findOne({ key: 'primary' });
    }

    let filename = profile?.resumeFile?.filename;
    let originalName = profile?.resumeFile?.originalName || 'Jegadeesh_M_Resume.pdf';
    let filePath = filename ? path.join(RESUME_DIR, filename) : '';

    if (!filePath || !fs.existsSync(filePath)) {
      const generated = await generateDefaultResumePdf();
      filename = generated.filename;
      originalName = generated.originalName;
      filePath = path.join(RESUME_DIR, filename);

      if (profile) {
        profile.resumeFile = generated;
        await profile.save();
      }
    }

    res.download(filePath, originalName);
  } catch (error) {
    next(error);
  }
};
