const { default: axios } = require("axios");

// fetchData function using async/await and error handling
async function fetchData() {
  try {
    const result = await new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("data fetched successfully");
      }, 1000);
    });
    return result;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Fetch data from a public API

async function getPosts() {
  const url = "https://jsonplaceholder.typicode.com/posts";

  try {
    //Request made for API
    const response = await axios.get(url);
    const posts = response.data;

    // Displaying first 5 entries
    for (let i = 0; i < 5; i++) {
      console.log(`Post: ${i + 1}`);
      console.log("Title:", posts[i].title);
      console.log("Body:", posts[i].body);
      console.log("\n");
    }
  } catch (error) {
    console.log(error.message);
  }
}
getPosts();

fetchData().then((msg) => {
  console.log(msg);
});

// Simulate multiple API calls:

function multipleEndpoints() {
  // URL's
  const postsUrl = "https://jsonplaceholder.typicode.com/posts";
  const commentsUrl = "https://jsonplaceholder.typicode.com/comments";
  // Promise all allows to succed only if all the response succed if one fails it will throw error
  Promise.all([axios.get(postsUrl), axios.get(commentsUrl)])
    .then(([postsResponse, commentsResponse]) => {
      const posts = postsResponse.data;
      const comments = commentsResponse.data;

      console.log("First Post:\n");
      console.log(posts[0]);

      console.log("First Comment:\n");
      console.log(comments[0]);
    })
    .catch((error) => {
      console.log(error.message);
    });
}

multipleEndpoints();
