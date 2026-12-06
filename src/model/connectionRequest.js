const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema({
    //sender and reciver 
    fromUserId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',//refrence to the user collection
        required: true
    },
     toUserId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
     },
    
status: {
    type: String,
    enum: {
        values: ["ignored", "interested", "accepted", "rejected"],
        message: "{VALUE} is incorrect status type"
    },
},

}, {
    timestamps: true,
});

connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });
connectionRequestSchema.pre("save", function () {
    if (String(this.fromUserId) === String(this.toUserId)) {
        throw new Error("Cannot send connection request to yourself!");
    }
    // next();
});
const connnectionRequestModel = new  mongoose.model('ConnectionRequest', connectionRequestSchema);
module.exports = connnectionRequestModel