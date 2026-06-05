import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || '/api';

// ─── Posts API ───────────────────────────────────────────────────────────────

/**
 * Fetch paginated feed
 * @param {number} page
 * @param {number} limit
 */
export const fetchPosts = async (page = 1, limit = 10) => {
  const { data } = await axios.get(`${API_URL}/posts?page=${page}&limit=${limit}`);
  return data;
};

/**
 * Create a new post (text + optional image)
 * @param {FormData} formData
 */
export const createPost = async (formData) => {
  const { data } = await axios.post(`${API_URL}/posts`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
};

/**
 * Delete a post by ID
 * @param {string} postId
 */
export const deletePost = async (postId) => {
  const { data } = await axios.delete(`${API_URL}/posts/${postId}`);
  return data;
};

/**
 * Toggle like on a post
 * @param {string} postId
 */
export const likePost = async (postId) => {
  const { data } = await axios.put(`${API_URL}/posts/${postId}/like`);
  return data;
};

/**
 * Add a comment to a post
 * @param {string} postId
 * @param {string} text
 */
export const addComment = async (postId, text) => {
  const { data } = await axios.post(`${API_URL}/posts/${postId}/comment`, { text });
  return data;
};

/**
 * Delete a comment from a post
 * @param {string} postId
 * @param {string} commentId
 */
export const deleteComment = async (postId, commentId) => {
  const { data } = await axios.delete(`${API_URL}/posts/${postId}/comment/${commentId}`);
  return data;
};
