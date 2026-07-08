import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import { Comment } from "../models/comments.model.js"
import {apiError} from "../utils/apiError.js"
import { apiResponse } from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandeler.js"

const getVideoComments = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    if (!isValidObjectId(videoId)) {
        throw new apiError(400, "Invalid video ID");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new apiError(404, "Video not found");
    }

    const comments = await Comment.find({
        video: videoId
    })
        .skip((page - 1) * limit)
        .limit(Number(limit))
        .sort({ createdAt: -1 });

    return res.status(200).json(
        new apiResponse(
            200,
            comments,
            "Video comments fetched successfully"
        )
    );
});
const addComment = asyncHandler(async (req, res) => {
    const { videoId } = req.params;
    const { content } = req.body;

    // Check video ID
    if (!isValidObjectId(videoId)) {
        throw new apiError(400, "Invalid video ID");
    }

    // Check comment content
    if (!content || content.trim() === "") {
        throw new apiError(400, "Comment content is required");
    }

    // Check if video exists
    const video = await Video.findById(videoId);

    if (!video) {
        throw new apiError(404, "Video not found");
    }

    // Create comment
    const comment = await Comment.create({
        content,
        video: videoId,
        owner: req.user?._id
    });

    return res.status(201).json(
        new apiResponse(
            201,
            comment,
            "Comment added successfully"
        )
    );
});

const updateComment = asyncHandler(async (req, res) => {
    // TODO: update a comment
    const { commentId } = req.params;
    const { content } = req.body;

    if (!isValidObjectId(commentId)) {
        throw new apiError(400, "Invalid comment ID");
    }

    if (!content || content.trim() === "") {
        throw new apiError(400, "Content is required");
    }

    const comment = await Comment.findById(commentId);

    if (!comment) {
        throw new apiError(404, "comment not found");
    }

    const updatedComment = await Comment.findByIdAndUpdate(
        commentId,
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
            updatedComment,
            "comment updated successfully"
        )
    );
});

const deleteComment = asyncHandler(async (req, res) => {
    // TODO: delete a comment
    const { commentId } = req.params;
    
        
        if (!isValidObjectId(commentId)) {
            throw new apiError(400, "Invalid comment ID");
        }
    
    
        const comment = await Comment.findById(commentId);
    
        if (!comment) {
            throw new apiError(404, "comment not found");
        }
    
        const deletedcomment = await Comment.findByIdAndDelete(commentId)
    
        if(!deletedcomment){
            throw new apiError(400,"not deleted")
        }
    
        if (tweet.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "You are not authorized to delete this comment");
    }
    
        return res.status(200)
        .json(new apiResponse(200,deletedComment,"comment deleted successfully"))
    })
    


export {
    getVideoComments, 
    addComment, 
    updateComment,
    deleteComment
    }