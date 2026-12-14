import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { sendResetPasswordEmail } from '../utils/emailService.js';

const signAuthToken = (user, rememberMe = false) => {
  const expiresIn = rememberMe
    ? process.env.JWT_REMEMBER_EXPIRES_IN || '30d'
    : process.env.JWT_EXPIRES_IN || '1d';

  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn }
  );
};

export const getAuthStatus = async (_req, res, next) => {
  try {
    const adminExists = await User.exists({ role: 'admin' });
    res.json({
      success: true,
      hasAdmin: Boolean(adminExists),
      inviteRequiredForAdmin: Boolean(adminExists && process.env.ADMIN_INVITE_CODE),
    });
  } catch (error) {
    next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    const { name, email, password, inviteCode } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    const adminExists = await User.exists({ role: 'admin' });
    let role = 'user';

    if (!adminExists) {
      // First registered account bootstraps the portfolio administrator
      role = 'admin';
    } else if (
      process.env.ADMIN_INVITE_CODE &&
      inviteCode &&
      inviteCode.trim() === process.env.ADMIN_INVITE_CODE.trim()
    ) {
      role = 'admin';
    } else if (inviteCode && inviteCode.trim()) {
      return res.status(403).json({
        success: false,
        message: 'Invalid admin invite code.',
      });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role,
    });

    const token = signAuthToken(user, false);

    res.status(201).json({
      success: true,
      message:
        role === 'admin'
          ? 'Admin account created successfully.'
          : 'Account created successfully (standard viewer role).',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password, rememberMe = false } = req.body;

    const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    user.lastLoginAt = new Date();
    await user.save({ validateBeforeSave: false });

    const token = signAuthToken(user, Boolean(rememberMe));

    res.json({
      success: true,
      message: 'Logged in successfully.',
      token,
      rememberMe: Boolean(rememberMe),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLoginAt: user.lastLoginAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res) => {
  res.json({
    success: true,
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      lastLoginAt: req.user.lastLoginAt,
    },
  });
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (user) {
      const rawToken = user.createPasswordResetToken();
      await user.save({ validateBeforeSave: false });

      const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
      const resetUrl = `${clientUrl}/admin/reset-password?token=${rawToken}`;

      await sendResetPasswordEmail({
        to: user.email,
        name: user.name,
        resetUrl,
      });
    }

    res.json({
      success: true,
      message:
        'If an account with that email exists, password reset instructions have been dispatched.',
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: new Date() },
    }).select('+password +resetPasswordToken +resetPasswordExpires');

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Password reset token is invalid or has expired.',
      });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({
      success: true,
      message: 'Password has been reset successfully. You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (_req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully.',
  });
};
