import mongoose, { isValidObjectId } from 'mongoose';
import { Video, User } from '../models/models.js';
import {
  uploadOnCloudinary,
  deleteOnCloudinary,
  asyncHandler,
  ApiResponse,
  ApiError,
} from '../utils/utils.js';

const getAllVideos = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, query, sortBy, sortType } = req.query;

  if (!query.trim()) {
    throw new ApiError(400, 'Search query is empty');
  }

  const allowedSortFields = ['createdAt', 'views', 'duration'];
  const sortField = allowedSortFields.includes(sortBy) ? sortBy : 'createdAt';
  const sortOrder = sortType === 'desc' ? -1 : 1;

  const options = {
    page: Number(page),
    limit: Number(limit),
  };

  const pipeLine = [
    {
      $match: { title: { $regex: query, $options: 'i' } },
    },
    {
      $lookup: {
        from: 'users',
        as: 'owner',
        localField: 'owner',
        foreignField: '_id',
        pipeline: [{ $project: { fullName: 1, userName: 1, avatar: 1 } }],
      },
    },
    {
      $addFields: { owner: { $first: '$owner' } },
    },
    {
      $sort: { [sortField]: sortOrder },
    },
    {
      $project: {
        videoFile: 1,
        thumbnail: 1,
        title: 1,
        duration: 1,
        views: 1,
        owner: 1,
      },
    },
  ];

  const result = await Video.aggregatePaginate(Video.aggregate(pipeLine), options);

  return res.status(200).json(new ApiResponse(200, result, 'All video related to query'));
});

const publishAVideo = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  // TODO: get video, upload to cloudinary, create video
});

const getVideoById = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  //TODO: get video by id
});

const updateVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  //TODO: update video details like title, description, thumbnail
});

const deleteVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
  //TODO: delete video
});

const togglePublishStatus = asyncHandler(async (req, res) => {
  const { videoId } = req.params;
});

export { getAllVideos, publishAVideo, getVideoById, updateVideo, deleteVideo, togglePublishStatus };
