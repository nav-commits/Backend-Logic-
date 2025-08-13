import { fetchPosts } from "./services/posts";

async function main() {
  try {
    const posts = await fetchPosts();
    console.log(`Fetched ${posts.length} posts`);
    console.log(posts)
  } catch (error) {
    console.error("Error in main:", error);
  }
}

main();
