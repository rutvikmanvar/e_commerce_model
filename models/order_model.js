import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    product_id:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product'
    },
    quantity:{
        type:Number,
        required:true,
    }
})

const orderSchema = new mongoose.Schema({
    order_price:{
        type:Number,
        required:true
    },
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    order_items:{
        type:[orderItemSchema]
    },
    address:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['PENDING','CANCELLED','DELIVERED'],
        default:'PENDING'
    }
},
{
    timestamps:true
}
)

export const Order = mongoose.model('Order',orderSchema)