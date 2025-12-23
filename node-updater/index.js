/**
 * Node Updater
 * ------------
 * This script simulates an automated article updater.
 * It sends new articles to the Laravel backend API.
 */

import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/articles";

// Sample articles to insert/update
const articles = [
  {
    title: "Introducing BeyondChats",
    content:
      "BeyondChats is built to help businesses engage customers with AI-powered conversations.",
    source_url: "https://beyondchats.com/blogs/"
  },
  {
    title: "How AI is Changing Customer Support",
    content:
      "This article discusses how AI-driven chat systems improve response time and customer satisfaction.",
    source_url: "https://beyondchats.com/blogs/"
  },
  {
    title: "Why Businesses Need Conversational AI",
    content:
      "Conversational AI helps businesses scale customer interactions efficiently.",
    source_url: "https://beyondchats.com/blogs/"
  }
];

// Run updater
async function runUpdater() {
  console.log("Starting article updater...");

  try {
    for (const article of articles) {
      await axios.post(API_URL, article);
      console.log(`Article processed: ${article.title}`);
    }

    console.log("Updater finished successfully.");
  } catch (error) {
    console.error(
      "Error running updater:",
      error.response?.data || error.message
    );
  }
}

// Execute
runUpdater();
