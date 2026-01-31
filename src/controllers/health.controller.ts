import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';

export const healthController = {
  checkHealth: asyncHandler(async (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: 'Server is healthy',
      timestamp: new Date().toISOString(),
    });
  }),

  getStatus: asyncHandler(async (req: Request, res: Response) => {
    res.status(200).json({
      success: true,
      message: 'API is running',
      data: {
        status: 'OK',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
      },
    });
  }),
};

