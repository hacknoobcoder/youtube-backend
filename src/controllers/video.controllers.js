import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import {apiError} from "../utils/apiError.js"
import { apiResponse } from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandeler.js"
import { uploadOnCloudnary } from "../utils/cloudnary.js";


const getAllVideos = asyncHandler(async (req, res) => {
    const {
        page = 1,
        limit = 10,
        query,
        sortBy = "createdAt",
        sortType = "desc",
        userId
    } = req.query;

if(!page||!limit){
    throw new apiError(400,"required field not matched")
}
    const filter = {};

    if (query) {
        filter.$or = [
            { title: { $regex: query, $options: "i" } },
            { description: { $regex: query, $options: "i" } }
        ];

        throw new apiError(401,"title description required")
    }

    if (userId) {
        filter.owner = userId;

        throw new apiError(401,"user id required for video")
    }

    const sortOptions = {
        [sortBy]: sortType === "asc" ? 1 : -1
    };

    const videos = await Video.find(filter)
        .sort(sortOptions)
        .skip((page - 1) * limit)
        .limit(Number(limit));

    return res.status(200).json(new apiResponse(200,videos,"video fetched"));
});

const publishAVideo = asyncHandler(async (req, res) => {
    const { title, description} = req.body
    // TODO: get video, upload to cloudinary, create video

    if(!title||!description){
        throw new apiError(400,"title description required")
    }

    const thumbnailLocalPath = await req.files?.thumbnail[0]?.path
    const videoLocalPath = await req.files?.videoFile[0]?.path

    if(!thumbnailLocalPath){
        throw new apiError(400,"thumbnail local path required")
    }

        if(!videoLocalPath){
        throw new apiError(400,"video local path required")
    }

    const thumbnail = await uploadOnCloudnary(thumbnailLocalPath)
    const videoFile = await uploadOnCloudnary(videoLocalPath)

    if(!thumbnail){
        throw new apiError(400,"without thumbnail upload failed")

    }

    if(!videoFile){
        throw new apiError(400,"without video upload failed")

    }
    console.log("Cloudinary Response:", videoFile);

    const video = await Video.create({
        title,
        description,
        videoFile: videoFile.url,
        thumbnail: thumbnail.url,
        duration : videoFile.duration,
        owner: req.user?._id,
        
    })

    return res.status(200)
    .json(new apiResponse(200,video,"video uploaded"))


})

const getVideoById = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: get video by id

    if(!videoId){
        throw new apiError(400,"video id required")
    }

    const video = await Video.findById(videoId)

    if(!video){
        throw new apiError(400,"not loaded video")
    }

    return res.status(200)
    .json(new apiResponse(200,video,"video id succefully fetched"))
})

const updateVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    const { title, description } = req.body;

    if (!videoId) {
        throw new apiError(400, "Invalid video id");
    }

    let updateFields = {};

    if (title) {
        updateFields.title = title;
    }

    if (description) {
        updateFields.description = description;
    }


    const thumbnailLocalPath = req.file?.path;

    if (thumbnailLocalPath) {
        const thumbnail = await uploadOnCloudinary(thumbnailLocalPath);

        if (!thumbnail?.url) {
            throw new apiError(400, "Thumbnail upload failed");
        }

        updateFields.thumbnail = thumbnail.url;
    }

    const video = await Video.findByIdAndUpdate(
        videoId,
        {
            $set: updateFields,
        },
        {
            new: true,
        }
    );

    if (video.owner.toString() !== req.user._id.toString()) {
        throw new apiError(403, "You are not authorized to update this video");
    }

    if (!video) {
        throw new apiError(404, "Video not found");
    }

    return res.status(200).json(
        new apiResponse(200, video, "Video updated successfully")
    );
});

const deleteVideo = asyncHandler(async (req, res) => {
    const { videoId } = req.params
    //TODO: delete video

    if(!videoId){
        throw new apiError(400,"videoid required")
    }

    const video = await Video.findById(videoId)

    if(!video){
        throw new apiError(400,"video id required")
    }

    if (video.owner.toString() !== req.user._id.toString()) {
        throw new apiError(403, "You are not authorized to delete this video");
    }




    const singlevideo = await Video.findByIdAndDelete(videoId)
    res.status(200)
    .json(new apiResponse(200,singlevideo,"video delete succefully"))
})

const togglePublishStatus = asyncHandler(async (req, res) => {
    const { videoId } = req.params

    if(!videoId){
        throw new apiError(400,"vide id not found")
    }

    const video = await Video.findById(videoId)

    if(!video){
        throw new apiError(400,"video not found")
    }

    if (video.owner.toString() !== req.user._id.toString()) {
        throw new apiError(403, "You are not authorized");
    }

    const updatedVideo = await Video.findByIdAndUpdate(
        videoId,
        {
            $set: {
                isPublished: !video.isPublished
            }
        },
        {
            new: true
        }
    );
        return res.status(200)
        .json(new apiResponse(200,updatedVideo,"succesfully toggle"))
})

export {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
}