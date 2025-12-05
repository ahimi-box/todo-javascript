import React, {useState} from "react";
import "./TaskModal.css";

// TaskModal コンポーネント
export default function TaskModal({
  // createかedit
  mode = "create",
  // 最初の値（編集時はタスクの値）
  initialTask = {},
  // 保存ボタンを押したときの処理
  onSubmit,
  // モーダルを閉じる処理
  onClose
}) {
  // 入力フォームの状態(タイトル、状態、期限)
  const [title, setTitle] = useState(initialTask.title || "");
  const [status, setStatus] = useState(initialTask.status || 0);
  const [dueDate, setDueDate] = useState(initialTask.due_date || "");
  
  //保存ボタンを押したとき
  const handleSubmit = () => {
    // 入力内容をまとめて親に渡す
    onSubmit({
      ...initialTask,
      title,
      status: Number(status),
      due_date:dueDate,
    });
    // 保存後に閉じる
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        {/* モーダルのタイトル */}
        <h2>{mode === "create" ? "タスク新規登録" : "タスク編集"}</h2>
        {/* タイトル入力欄 */}
        <div>
          <label>タイトル</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        {/* ステータス選択 */}
        <div>
          <label>状態</label>
            <select value={status} onChange={(e) => setStatus(e.currentTarget.value)}>
              <option value="0">未着手</option>
              <option value="1">着手中</option>
              <option value="2">完了</option>
            </select>
        </div>
        {/* 期限 */}
        <div>
          <label>期限</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </div>
        {/* ボタン */}
        <div className="modal-buttons">
          <button type="button" className="save-btn" onClick={handleSubmit}>
            {mode === "create" ? "作成する" : "更新する"}
          </button>

          <button  type="button" className="cancel-btn" onClick={onClose}>キャンセル</button>
        </div>
      </div>
    </div>
  );
}