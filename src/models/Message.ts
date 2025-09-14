import { Schema, model, Document } from "mongoose";

export interface IMessage extends Document {
  sender: Schema.Types.ObjectId;
  receiver: Schema.Types.ObjectId;
  text: string;
}

const messageSchema = new Schema<IMessage>(
  {
    sender: { type: Schema.Types.ObjectId, ref: "User" },
    receiver: { type: Schema.Types.ObjectId, ref: "User" },
    text: String,
  },
  { timestamps: true }
);

export default model<IMessage>("Message", messageSchema);
