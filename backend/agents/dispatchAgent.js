import axios from "axios";

export async function dispatchAgent(email, priority) {
  let retries = 0;

  while (retries < 3) {
    try {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        { lead_email: email, priority }
      );
      return { success: true, code: res.status, retries };
    } catch (err) {
      retries++;
      console.log(`[DISPATCH] Retry ${retries}`);
    }
  }

  return { success: false, code: null, retries: 2 };
}