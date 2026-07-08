import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import { Playlist } from "../models/playlist.model.js"
import { Like } from "../models/likes.model.js"
import {apiError} from "../utils/apiError.js"
import { apiResponse } from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandeler.js"
import { Tweet } from "../models/tweets.model.js"

const toggleVideoLike = asyncHandler(async (req, res) => {
    const { videoId } = req.params;

    if (!isValidObjectId(videoId)) {
        throw new apiError(400, "Invalid video ID");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new apiError(404, "Video not found");
    }

    const like = await Like.findOne({
        video: videoId,
        likedBy: req.user?._id
    });

    if (like) {
        await Like.findByIdAndDelete(like._id);

        return res.status(200).json(
            new apiResponse(200, {}, "Video unliked successfully")
        );
    }

    const newLike = await Like.create({
        video: videoId,
        likedBy: req.user?._id
    });

    return res.status(200).json(
        new apiResponse(
            200,
            newLike,
            "Video liked successfully"
        )
    );
});

const toggleCommentLike = asyncHandler(async (req, res) => {
    const {commentId} = req.params
    if (!isValidObjectId(commentId)) {
        throw new apiError(400, "Invalid comment ID");
    }

    const comment = await Comment.findById(commentId);

    if (!comment) {
        throw new apiError(404, "comment not found");
    }

    const like = await Like.findOne({
        comment: commentId,
        likedBy: req.user?._id
    });

    if (comment) {
        await Like.findByIdAndDelete(like._id);

        return res.status(200).json(
            new apiResponse(200, {}, "comment unliked successfully")
        );
    }

    const newLike = await Like.create({
        comment: commentId,
        likedBy: req.user?._id
    });

    return res.status(200).json(
        new apiResponse(
            200,
            newLike,
            "comment liked successfully"
        )
    );

})

const toggleTweetLike = asyncHandler(async (req, res) => {
    const {tweetId} = req.params
    //TODO: toggle like on tweet
    if (!isValidObjectId(tweetId)) {
        throw new apiError(400, "Invalid tweet ID");
    }

    const tweet = await Tweet.findById(tweetId);

    if (!tweet) {
        throw new apiError(404, "tweet not found");
    }

    const like = await Like.findOne({
        tweet: tweetId,
        likedBy: req.user?._id
    });

    if (tweet) {
        await Like.findByIdAndDelete(like._id);

        return res.status(200).json(
            new apiResponse(200, {}, "tweet unliked successfully")
        );
    }

    const newLike = await Like.create({
        tweet: tweetId,
        likedBy: req.user?._id
    });

    return res.status(200).json(
        new apiResponse(
            200,
            newLike,
            "tweet liked successfully"
        )
    );


}
)

const getLikedVideos = asyncHandler(async (req, res) => {
    //TODO: get all liked videos
    const getLikedVideos = asyncHandler(async (req, res) => {

    const likedVideos = await Like.aggregate([
        {
            $match: {
                likedBy: "User",
            }
        },
        {
            $lookup: {
                from: "Videos",
                localField: "video",
                foreignField: "_id",
                as: "video"
            }
        },
        {
            $unwind: "$video"
        },
        {
            $project: {
                _id: 0,
                videoId: "$video._id",
                title: "$video.title",
                description: "$video.description",
                thumbnail: "$video.thumbnail",
                videoFile: "$video.videoFile",
                views: "$video.views",
                createdAt: "$video.createdAt"
            }
        }
    ]);

    return res.status(200).json(
        new apiResponse(
            200,
            likedVideos,
            "Liked videos fetched successfully"
        )
    );
});
})

export {
    toggleCommentLike,
    toggleTweetLike,
    toggleVideoLike,
    getLikedVideos
}