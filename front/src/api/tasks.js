import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

/**
 * 全タスク取得
 * @returns {Promise<Array>} タスク配列
 */
export const getAllTasks = async () => {
  const response = await axios.get(`${BASE_URL}/tasks`);
  return response.data; // { id, title, status, due_date, created_at } の配列
};

/**
 * フォルダごとのタスク取得
 * @param {number} folderId フォルダID
 * @returns {Promise<Array>} タスク配列
 */
export const getTasksByFolder = async (folderId) => {
  const response = await axios.get(`${BASE_URL}/folders/${folderId}/tasks`);
  return response.data;
};

/**
 * タスク作成
 * @param {number} folderId フォルダID
 * @param {string} title タスク名
 * @returns {Promise<Object>} 作成されたタスク
 */
export const createTask = async ({ folder_id, title, due_date = null}) => {
  const response = await axios.post(`${BASE_URL}/folders/${folder_id}/tasks`, {title, status: 0, due_date});
  return response.data;
}

/**
 * タスク更新
 * @param {number} taskId タスクID
 * @param {Object} data 更新データ { title?: string, completed?: boolean }
 * @returns {Promise<Object>} 更新されたタスク
 */
export const updateTask = async (folder_id, taskId, { title, status, due_date }) => {
  const response = await axios.put(`${BASE_URL}/folders/${folder_id}/tasks/${taskId}`, { title, status, due_date });
  return response.data;
}

/**
 * タスク削除
 * @param {number} taskId タスクID
 */
export const deleteTask = async (folder_id, taskId) => {
  await axios.delete(`${BASE_URL}/folders/${folder_id}/tasks/${taskId}`);
}