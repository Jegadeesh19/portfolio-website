import TimelineItem from '../models/TimelineItem.js';

export const getTimelineItems = async (_req, res, next) => {
  try {
    const items = await TimelineItem.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

export const createTimelineItem = async (req, res, next) => {
  try {
    const item = await TimelineItem.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Timeline item created successfully.',
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTimelineItem = async (req, res, next) => {
  try {
    const item = await TimelineItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Timeline item not found.' });
    }
    res.json({
      success: true,
      message: 'Timeline item updated successfully.',
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTimelineItem = async (req, res, next) => {
  try {
    const item = await TimelineItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Timeline item not found.' });
    }
    res.json({
      success: true,
      message: 'Timeline item deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};
