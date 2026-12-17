const { ChatPromptTemplate } = require("@langchain/core/prompts");
const { ChatGoogleGenerativeAI } = require("@langchain/google-genai");
const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");

const app = express();
app.use(cors());
app.use(express.json());

dotenv.config();

const chatModel = new ChatGoogleGenerativeAI({
  model: "gemini-3.8-flash",
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0.7,
  maxOutputTokens: 1000,
  maxRetries: 2,
});

const runFunc = async () => {
  const promptTemplate = ChatPromptTemplate.fromMessages([
    ["system", "You are an experienced {role} interviewe"],
    [
      "human",
      "Ask me an interview question about {topic} at {difficulty} level",
    ],
  ]);

  const partialPrompt = promptTemplate.partial({
    role: "Frontend Developer",
    difficulty: "Intermediate",
  });

  const prompt = await partialPrompt.invoke({
    topic: "promise",
  });

  const res = await chatModel.invoke(prompt);

  console.log(res.content);
};

runFunc();
