import Skill from '../models/Skill.js';

export const getSkills = async (_req, res, next) => {
  try {
    const skills = await Skill.find().sort({ category: 1, order: 1, name: 1 });
    res.json({ success: true, data: skills });
  } catch (error) {
    next(error);
  }
};

export const createSkill = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.proficiency === '' || payload.proficiency === undefined) {
      payload.proficiency = null;
    }
    const skill = await Skill.create(payload);
    res.status(201).json({
      success: true,
      message: 'Skill added successfully.',
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSkill = async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.proficiency === '') {
      payload.proficiency = null;
    }
    const skill = await Skill.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!skill) {
      return res.status(404).json({ success: false, message: 'Skill not found.' });
    }
    res.json({
      success: true,
      message: 'Skill updated successfully.',
      data: skill,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSkill = async (req, res, next) => {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id);
    if (!skill) {
      return res.status(404).json({ success: false, message: 'Skill not found.' });
    }
    res.json({
      success: true,
      message: 'Skill deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
