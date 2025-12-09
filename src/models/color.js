import mongoose, { Schema } from "mongoose";

const colorSchema = new Schema({
  nombre: {
    type: String,
    required: true,
    minLength: 3,
    maxLenght: 20
  }
});

const Color = mongoose.model("colore", colorSchema);

export default Color;
