import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import { Tweet } from "../models/tweets.model.js"
import {apiError} from "../utils/apiError.js"
import { apiResponse } from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandeler.js"


const createTweet = asyncHandler(async (req, res) => {
    const { content } = req.body;

    if (!content || content.trim() === "") {
        throw new apiError(400, "Tweet content is required");
    }

    const tweet = await Tweet.create({
        content,
        owner: req.user?._id
    });

    return res.status(201).json(
        new apiResponse(
            201,
            tweet,
            "Tweet created successfully"
        )
    );
});

const getUserTweets = asyncHandler(async (req, res) => {
    const { userId } = req.params;

    if (!isValidObjectId(userId)) {
        throw new apiError(400, "Invalid user ID");
    }

    const tweets = await Tweet.find({
        owner: userId
    });

    if(tweets.length===0){
        throw new apiError(400,"zero tweets")
    }

    return res.status(200).json(
        new apiResponse(
            200,
            tweets,
            "User tweets fetched successfully"
        )
    );
});

const updateTweet = asyncHandler(async (req, res) => {
    const { tweetId } = req.params;
    const { content } = req.body;

    if (!isValidObjectId(tweetId)) {
        throw new apiError(400, "Invalid tweet ID");
    }

    if (!content || content.trim() === "") {
        throw new apiError(400, "Content is required");
    }

    const tweet = await Tweet.findById(tweetId);

    if (!tweet) {
        throw new apiError(404, "Tweet not found");
    }

    const updatedTweet = await Tweet.findByIdAndUpdate(
        tweetId,
        {
            $set: {
                content: content
            }
        },
        {
            new: true
        }
    );

    return res.status(200).json(
        new apiResponse(
            200,
            updatedTweet,
            "Tweet updated successfully"
        )
    );
});
const deleteTweet = asyncHandler(async (req, res) => {
    //TODO: delete tweet

    const { tweetId } = req.params;

    
    if (!isValidObjectId(tweetId)) {
        throw new apiError(400, "Invalid tweet ID");
    }


    const tweet = await Tweet.findById(tweetId);

    if (!tweet) {
        throw new apiError(404, "Tweet not found");
    }

    const deletedTweet = await Tweet.findByIdAndDelete(tweetId)

    if(!deletedTweet){
        throw new apiError(400,"not deleted")
    }

    if (tweet.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You are not authorized to delete this tweet");
}

    return res.status(200)
    .json(new apiResponse(200,deletedTweet,"tweet deleted successfully"))
})

export {
    createTweet,
    getUserTweets,
    updateTweet,
    deleteTweet
}