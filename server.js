const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const {
  GoogleGenerativeAIEmbeddings,
  ChatGoogleGenerativeAI,
} = require("@langchain/google-genai");

const { SystemMessage, HumanMessage } = require("@langchain/core/messages");
const { ChatPromptTemplate } = require("@langchain/core/prompts");

const app = express();

app.use(cors());
app.use(express.json());

dotenv.config();

// 1. Initialize embedding model
// const embeddings = new GoogleGenerativeAIEmbeddings({
//   apiKey: process.env.GOOGLE_API_KEY,
//   modelName: "gemini-embedding-001",
// });

// 2. Sample documents
// const documents = [
//   "Virat Kohli is an Indian cricketer known for his aggressive batting and leadership.",
//   "MS Dhoni is a former Indian captain famous for his calm demeanor and finishing skills.",
//   "Sachin Tendulkar is known as the God of Cricket and holds many batting records.",
//   "Rohit Sharma is known for his elegant batting and record-breaking double centuries.",
//   "Jasprit Bumrah is an Indian fast bowler known for his unorthodox action and yorkers.",
// ];

// 3. Cosine similarity function

// async function testEmbeddings() {
//   try {
//     const result = await embeddings.embedQuery(
//       "Virat Kohli is an Indian crickete",
//     );
//     console.log("Embedding generated successfully");
//     console.log("Vector Dimensions", result.length);
//     console.log("First 5 values:", result.slice(0, 5));
//   } catch (error) {
//     console.log(error);
//   }
// }

// testEmbeddings();

const chatModel = new ChatGoogleGenerativeAI({
  model: "gemini-3.8-flash",
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0.7,
  maxOutputTokens: 5000,
  maxRetries: 3,
});

// const runChat =async()=>{
//     try {
//       const result= await chatModel.invoke([
//         new SystemMessage(`You are a strict JavaScript interviewer. Give short technical answers.`),
//         new HumanMessage(`Explain closure in javascript`)
//       ])

//       console.log(result.content);
//     } catch (error) {
//       console.log(error);
//     }
// };

// runChat();

async function func() {
  const promptTemplate = ChatPromptTemplate.fromMessages([
    [
      "system",
      "You are an experienced {subject} teacher. Explain concepts in {level} language.",
    ],
    ["human", "Explain {topic}"],
  ]);

  const partialPrompt = await promptTemplate.partial({
    subject: "javascript",
    level: "expert",
  });

  const prompt = await partialPrompt.invoke({
    subject: "python",
    topic:"dictionary"
  });

  console.log(prompt.messages);

  const res = await chatModel.invoke(prompt);

  console.log(res.content);
}

func();

console.log("faaah");
