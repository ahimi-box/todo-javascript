import React, {useState} from "react";
import "./FolderModal.css";

// Folderコンポーネント
export default function FolderModal({
  // createかedit
  mode = "create",
  // 最初の値（編集時はフォルダの値）
  initialFolder = {},
  // 保存ボタンを押したときの処理
  onSubmit,
  // モーダルを閉じる処理
  onClose  
}) {
  // 入力フォームの状態(タイトル)
  const [title, setTitle] = useState(initialFolder.title || "");

  // ボタンを押したとき
  const handleSubmit = async (e) => {
    // フォームのリロード防止
    e.preventDefault();
    // バリデーション
    if (!title || title.trim() === "") {
      alert("タイトルは必須です");
      return;
    }
    try {
      // 入力を親に渡す
      await onSubmit({
        ...initialFolder,
        title
      });
      // 保存後に閉じる
      onClose();
    } catch (error) {
      console.error("フォルダ作成エラー:", error);
      alert("フォルダの作成に失敗しました");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="modal-overlay">
        <div className="modal">
          {/* モーダルのタイトル */}
          <h2>{mode === "create" ? "フォルダ新規登録" : "フォルダ編集"}</h2>
          {/* タイトル入力欄 */}
          <div>
            <label>タイトル</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          {/* ボタン */}
          <div className="modal-buttons">
            <button type="button" className="save-btn" onClick={handleSubmit}>
              {mode === "create" ? "作成する" : "更新する"}
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>キャンセル</button>
          </div>
        </div>
      </div>
    </form>
  );
}
