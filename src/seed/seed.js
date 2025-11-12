import mongoose from "mongoose";
import dotenv from "dotenv";
import Qualification from "../models/Qualifications.js";

dotenv.config();

async function run() {
  await mongoose.connect(process.env.MONGODB_URI);

  await Qualification.deleteMany({});
  await Qualification.insertMany([
    {
      title: "Mr.",
      firstname: "Ravindra",
      lastname: "Michael",
      email: "ravindra.patil@example.com",
      completion: new Date("2025-05-20"),
      description:
        "Completed Full Stack Web Development Certification specializing in MERN stack and RESTful APIs."
    },
    {
      title: "Ms.",
      firstname: "Jennifer",
      lastname: "Lopez",
      email: "jennifer.lopez@example.com",
      completion: new Date("2024-11-15"),
      description:
        "Graduated with a Diploma in Computer Programming from Centennial College."
    },
    {
      title: "Mr.",
      firstname: "Tim",
      lastname: "Clarke",
      email: "swapnil.sharma@example.com",
      completion: new Date("2023-08-10"),
      description:
        "Completed Bachelor’s in Information Technology focusing on software analysis and database design."
    },
    {
      title: "Mrs.",
      firstname: "Anita",
      lastname: "Smith",
      email: "anita.patel@example.com",
      completion: new Date("2022-12-05"),
      description:
        "Earned Master's degree in Computer Science with specialization in AI and Data Analytics."
    }
  ]);

  console.log("Seeded ✅");
  await mongoose.disconnect();
}
run().catch((e) => console.error(e));
