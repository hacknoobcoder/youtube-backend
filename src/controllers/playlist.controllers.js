import mongoose, {isValidObjectId} from "mongoose"
import {Video} from "../models/video.model.js"
import {User} from "../models/user.model.js"
import { Playlist } from "../models/playlist.model.js"
import {apiError} from "../utils/apiError.js"
import { apiResponse } from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandeler.js"
import { uploadOnCloudnary } from "../utils/cloudnary.js";


const createPlaylist = asyncHandler(async (req, res) => {
    console.log(createPlaylist)
    const {name, description} = req.body
    if(!name||!description){
        throw new apiError(400,"name or description required")
    }


    //TODO: create playlist


    const playlist = await Playlist.create({
        name,
        description,
        owner : req.user?._id
    })
    console.log(req.user?._id)
    console.log(playlist)
    return res.status(200)
    .json(new apiResponse(200,playlist,"playlist created"))
})

const getUserPlaylists = asyncHandler(async (req, res) => {
    const { userId } = req.params;

    if (!isValidObjectId(userId)) {
        throw new apiError(400, "Invalid user ID");
    }

    const playlists = await Playlist.find({
        owner: userId
    });

    return res.status(200).json(
        new apiResponse(
            200,
            playlists,
            "User playlists fetched successfully"
        )
    );
});

const getPlaylistById = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    //TODO: get playlist by id

    if(!isValidObjectId(playlistId)){
        throw new apiError(400,"not found")
    }

    const playlist = await Playlist.findById(playlistId)

    if(!playlist){
        throw new apiError(400,"playlist id not found")
    }

    return res.status(200)
    .json(new apiResponse(200,playlist,"playlist id fetched successfully"))
})

const addVideoToPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.params;

    if (!isValidObjectId(playlistId) || !isValidObjectId(videoId)) {
        throw new apiError(400, "Invalid playlist or video ID");
    }

    const playlist = await Playlist.findById(playlistId);

    if (!playlist) {
        throw new apiError(404, "Playlist not found");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new apiError(404, "Video not found");
    }

    playlist.videos.push(videoId);

    await playlist.save();

    return res.status(200).json(
        new apiResponse(
            200,
            playlist,
            "Video added to playlist successfully"
        )
    );
});
const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const {playlistId, videoId} = req.params
    // TODO: remove video from playlist

    if (!isValidObjectId(playlistId) || !isValidObjectId(videoId)) {
        throw new apiError(400, "Invalid playlist or video ID");
    }

    const playlist = await Playlist.findById(playlistId);

    if (!playlist) {
        throw new apiError(404, "Playlist not found");
    }

    const video = await Video.findById(videoId);

    if (!video) {
        throw new apiError(404, "Video not found");
    }

    playlist.video.remove(videoId)
    await playlist.save()

    return res.status(200)
    .json(new apiResponse(200,playlist,"video removed in playlist"))
})

const deletePlaylist = asyncHandler(async (req, res) => {
    const {playlistId} = req.params
    // TODO: delete playlist
if (!isValidObjectId(playlistId)) {
        throw new apiError(400, "Invalid playlist  ID");
    }

    const playlist = await Playlist.findByIdAndDelete(playlistId);

    if (!playlist) {
        throw new apiError(404, "Playlist not found");
    }

    return res.status(200)
    .json(new apiResponse(200,playlist,"playlist deleted successfully"))


})

const updatePlaylist = asyncHandler(async (req, res) => {
    const { playlistId } = req.params;
    const { name, description } = req.body;

    if (!isValidObjectId(playlistId)) {
        throw new ApiError(400, "Invalid playlist ID");
    }

    const playlist = await Playlist.findById(playlistId);

    if (!playlist) {
        throw new ApiError(404, "Playlist not found");
    }

    // Optional: Only owner can update
    if (playlist.owner.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "You are not authorized");
    }

    const updatedPlaylist = await Playlist.findByIdAndUpdate(
        playlistId,
        {
            $set: {
                name,
                description
            }
        },
        {
            new: true
        }
    );

    return res.status(200).json(
        new apiResponse(
            200,
            updatedPlaylist,
            "Playlist updated successfully"
        )
    );
});

export {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
}