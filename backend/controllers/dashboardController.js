import Certification from '../models/Certification.js';
import ContactMessage from '../models/ContactMessage.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import TimelineItem from '../models/TimelineItem.js';

export const getDashboardOverview = async (_req, res, next) => {
  try {
    const [
      totalProjects,
      totalSkills,
      totalCertifications,
      totalTimelineItems,
      totalMessages,
      unreadMessages,
      recentMessages,
      profile,
    ] = await Promise.all([
      Project.countDocuments(),
      Skill.countDocuments(),
      Certification.countDocuments(),
      TimelineItem.countDocuments(),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ status: 'unread' }),
      ContactMessage.find().sort({ createdAt: -1 }).limit(5),
      Profile.findOne({ key: 'primary' }),
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalProjects,
          totalSkills,
          totalCertifications,
          totalTimelineItems,
          totalMessages,
          unreadMessages,
        },
        recentMessages,
        resumeUpdatedAt: profile?.resumeFile?.updatedAt || null,
        resumeName: profile?.resumeFile?.originalName || null,
      },
    });
  } catch (error) {
    next(error);
  }
};
