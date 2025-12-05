import axios from "axios";

const BASE_URL = "http://localhost:8000/api";

export const getFolders = async () => {
  const response = await axios.get(`${BASE_URL}/folders`);
  return response.data;
};

export const createFolder = async (folderData) => {
  // console.log("APIに送るデータ:", folderData);
  try {
    const response = await axios.post(`${BASE_URL}/folders`, { title: folderData.title }, {
    headers: {'Content-Type': 'application/json'},
    withCredentials: true
  })
    // const response = await axios.post(`${BASE_URL}/folders`, { title: folderData.title });
    console.log("作成成功：", response.data);
    return response.data;
  } catch (error) {
    console.error('フォルダ作成エラー:', error);
    throw error;  // 必要なら呼び出し元でハンドリング
  }
};

export const updateFolder = async (folderId, folderData) => {
  const response = await axios.put(`${BASE_URL}/folders/${folderId}`, { title: folderData.title });
  return response.data;
};

export const deleteFolder = async (folderId) => {
  await axios.delete(`${BASE_URL}/folders/${folderId}`);
};