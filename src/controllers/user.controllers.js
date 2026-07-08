import asyncHandler from "../utils/asyncHandeler.js";
import {apiError} from "../utils/apiError.js"
import { User } from "../models/user.model.js";
import { uploadOnCloudnary } from "../utils/cloudnary.js";
import { apiResponse } from "../utils/apiResponse.js";
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken"
import mongoose from "mongoose";

const generateAccessAndRefreshTokens = async (userId) => {
    try {

        const user = await User.findById(userId)

        if (!user) {
            throw new Error("User not found")
        }

        const accessToken = user.generateAccessToken()
        const refreshToken = user.genrateRefreshToken()
        // console.log(`access token :${accessToken}`)
        // console.log(`refresh token :${refreshToken}`)

        user.refreshToken = refreshToken

        await user.save({
            validateBeforeSave: false
        })

        return { accessToken, refreshToken }

    } catch (error) {

        console.log("TOKEN ERROR:", error)

        throw new apiError(
            400,
            "something went wrong to generate access and refresh token"
        )
    }
}

const registerUser = asyncHandler(async (req,res)=>{
    const {fullname ,username ,email, password} = req.body
    // console.log("email :",email)

// get user details from frontend

if (
    [fullname, email, username, password].some(
        (field) => field?.trim() === ""
    )
) {
    throw new apiError(400, "all fields are required")
}
//


// check user already exist

    const existedUser = await User.findOne({
        $or :[{username},{email}]
    })
    if(existedUser){
        throw new apiError(400,"aready exists")
    }
    //

    // check for img and Avatar must be required

    const avatarLocalPth = req.files?.avatar[0]?.path
    const coverImgLocalPath = req.files?.coverImg[0]?.path

    if(!avatarLocalPth){
        throw new apiError(400,"avatar required")
    }
// 

// upload them to server cloudnery
    const avatar = await uploadOnCloudnary(avatarLocalPth)
    const coverImg = await uploadOnCloudnary(coverImgLocalPath)

    if(!avatar){
        throw new apiError(400,"avatar required")
    }
    // 

    // create user object entry in database

    const user = await User.create({
        fullname,
        avatar : avatar.url,
        coverImg : coverImg?.url || "",
        email,
        password,
        username : username.toLowerCase(),
    })
    // 

    // remove password and refresh token field from response 

    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )
    // 

    // check for user creation

    if(!createdUser){
        throw new apiError(500 ,"something went wrong while registering the user")
    }
    // 

    //  return response 
    return res.status(201).json(
        new apiResponse(200,createdUser,"user registerd successfully")
    )
    // 
})

const loginUser = asyncHandler(async (req,res)=>{

    const {email,username,password} = req.body
    // console.log(email,username,password)
    // console.log(req.body)


    if(!username && !email){
        throw new apiError(400,"username or email required")
    }

    const user = await User.findOne({
        $or : [{email},{username}]
    })

    if(!user){
        throw new apiError(404 ,"user does not exists")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if(!isPasswordValid){
        throw new apiError(401,"invalid user password")
    }

    const {accessToken,refreshToken} = await generateAccessAndRefreshTokens(user._id)

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken")

    const options = {
        httpOnly : true,
        secure : false,
    }

    return res.status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(
        new apiResponse(200,{
            user : loggedInUser,accessToken,refreshToken
        },
        "user logged in successfully"
    )
    )

})

const logOutUser = asyncHandler(async (req,res)=>{
    await User.findByIdAndUpdate(
        req.user._id,{
            $set : {
                refreshToken : undefined
            }
        },
        {
            new : true
        }
    )
        const options = {
        httpOnly : true,
        secure : false,
    }
    return res.status(200)
    .clearCookie("accessToken",options)
    .clearCookie("refreshToken",options)
    .json(new apiResponse(200,{ },

    "user logged out successfully"))


})

const refreshAccessToken = asyncHandler(async (req,res)=>{

    const inComingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if(!inComingRefreshToken){
        throw new apiError(401,"Unauthorizied request")
    }
try {
    const decodedToken = jwt.verify(
        inComingRefreshToken,
        process.env.REFRESH_TOKEN_SECRET
    )

    const user = await User.findById(decodedToken?._id)

    if(!user){
        throw new apiError(401,"Invalid refresh token")
    }

    if(inComingRefreshToken !== user?.refreshToken) {
        throw new apiError(401,"Refresh token is expired or used ")
        
    }

    const options = {
        httpOnly : true,
        secure : true,
    }

    const {accessToken,newRefreshToken} = generateAccessAndRefreshTokens(user._id)

    return res 
    .status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",newRefreshToken,options)
    .json(
        new apiResponse(200,
            {accessToken: accessToken,refreshToken: newRefreshToken},
            "Access token refreshed successfully"

        )
    )
} catch (error){
    throw new apiError(400 ,error?.message || "Invalid refresh token")

}

})

const changeCurrentPassword = asyncHandler(async (req,res)=>{

    const {oldPassword,newPassword } = req.body

    const user = await User.findById(req.user?._id)

    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword)

    if(!isPasswordCorrect){
        throw new apiError(400,"Invalid old Password")
    }

    user.password = newPassword

    await user.save({validateBeforeSave : false})

    return res.status(200)
    .json(new apiResponse(200,{},"password changed succesfully"))
})

const getCuurentUser = asyncHandler(async (req,res)=>{
    return res.status(200)
    .json(200,req.user,"current user fetched successfully")
})

const updateAccountDetails = asyncHandler(async (req,res)=>{
    
    const  { fullname ,email} = req.body

    if(!fullname || !email){
        throw new apiError(400,"all fields are required")
    }

    const user = User.findByIdAndDelete(req.user?._id,
        {

        $set : {
            fullname : fullname,
            email : email,
        },
        },{
            new : true
        }
).select("-password")

return res.status(200)
    .json(new apiResponse(200,user,"account updated succesfully"))
})

const updateUserAvatar = asyncHandler(async (req,res) =>{

    const avatarLocalPth = req.file?.path

    if(!avatarLocalPth){
        throw new apiError(400,"Avatar file is Missing")
    }

    const avatar = await uploadOnCloudnary(avatarLocalPth)

    if(!avatar.url){
        throw new apiError(400,"Error while uploading on avatar")
    }

    const user = await User.findByIdAndUpdate(req.user?._id,{
        $set: {
            avatar : avatar.url
        }
    },{
        new : true
    }
).select("-password")

return res.status(200)
.json(new apiResponse(200,user,"avatar updated succesfully"))
})

const updateUserCoverImg = asyncHandler(async (req,res) =>{

    const coverImgLocalPth = req.file?.path

    if(!coverImgLocalPth ){
        throw new apiError(400,"cover Image  file is Missing")
    }

    const coverImg = await uploadOnCloudnary(coverImgLocalPth)

    if(!coverImg.url){
        throw new apiError(400,"Error while uploading on cover Image")
    }

    const user = await User.findByIdAndUpdate(req.user?._id,{
        $set: {
            coverImg : coverImg.url
        }
    },{
        new : true
    }
).select("-password")

return res.status(200)
.json(new apiResponse(200,user,"cover image updated succesfully"))
})


const getUserChannelProfile = asyncHandler(async(req,res)=>{
    
    const {username} = req.params

    if(!username?.trim()){
        throw new apiError(400,"username is missing")
    }

    const channel = await User.aggregate([
        {
            $match : {
                username : username?.toLowerCase()
            }
            
        },
        {
            $lookup:{
                from : "Subscriptions",
                localField: "_id",
                foreignField:"channel",
                as : "subscribers"
            }
        },
        {
            $lookup:{
                from : "Subscriptions",
                localField: "_id",
                foreignField:"subscriber",
                as : "subscribedTo"
            }
        },
        {
            $addFields :{
                subscribersCount :{
                    $size : "$subscribers"
                },
                channelSubscribedToCount : {
                    $size : "$subscribedTo"
                },
                isSubscribed :{
                    $cond :{
                        if :{$in:[req.user?._id,"subscribers.subscriber"]},
                        then: true,
                        else: false,
                        
                    }
                }
            }

        },
        {
            $project :{
                fullname :1,
                username : 1,
                subscribersCount : 1,
                channelSubscribedToCount : 1,
                isSubscribed : 1,
                avatar : 1,
                coverImg : 1,
                email : 1,
            }
        }
    ])

    
    // console.log(channel)

    if(!channel?.length){
        throw new apiError(400,"channel does'nt exists")
    }

    return res.status(200)
    .json(
        new apiResponse(200,channel[0],"channel fetched successfully")
    )
})

const getWatchHistary = asyncHandler(async (req,res)=>{


        const user = await User.aggregate([
            {
                $match : {
                    _id : new mongoose.Types.ObjectId(req.user._id)
                },
            },
            {
                $lookup : {
                    from : "Videos",
                    localField : "watchHistory",
                    foreignField : "_id",
                    as : "watchHistory"
                },
                pipeline:[
                    {
                        $lookup :{
                            from : "Users",
                            localField: "owner",
                            foreignField : "_id",
                            as : "owner"
                        },
                        pipeline:[
                            {
                                $project: {
                                    fullname:1,
                                    username:1,
                                    avatar:1
                                }
                            }
                        ]
                    }
                ]
            },{
                $addFields:{
                    owner :{
                        $first: "$owner"
                    }
                }
            }
    ])

return res.status(200)
.json(new apiResponse(200,user[0].watchHistory,"watch history fetched successfully"))
    })



export { registerUser
    , loginUser 
    , logOutUser, 
    refreshAccessToken , 
    changeCurrentPassword, 
    getCuurentUser, 
    updateAccountDetails, 
    updateUserAvatar,
    updateUserCoverImg,
    getUserChannelProfile,
    getWatchHistary,
    
};