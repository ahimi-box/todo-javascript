import "./TasksList.css";

export default function TasksList({ tasks, onEditTask, onDeleteTask, onChangeStatus, selectedFolderId ,showFlash }) {
  return(
    <table>
      <thead>
        <tr>
          <th>タイトル</th>
          <th>状態</th>
          <th>期限</th>
          <th>作成日</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {tasks.length > 0 ? (
          tasks.map(task => {
            // 状態に応じてアイコンをつける
            let statusIcon = "";
            if (task.status === 0) statusIcon = "⚠️"; //未着手
            else if (task.status === 1) statusIcon = "⏳"; //着手中
            // 状態に応じたクラス
            let rowClass =
             task.status ===0 ? "not-started" : // もし status が 0 なら "not-started"
             task.status === 1 ? "in-progress" : // それ以外で status が 1 なら "in-progress"
             "completed"; //それ以外（2など）は "completed"
        
            return (
              <tr key={task.id} className={rowClass}>            
                <td>{statusIcon} {task.title}</td>
                <td>
                  {/* 0だったら未着手、1だったら着手中、それ以外(2)なら完了 */}
                  {/* {task.status === 0 ? "未着手" : task.status === 1 ? "着手中" : "完了"} */}
                  {selectedFolderId ? (
                    <select
                      className={rowClass}
                      value={Number(task.status)} 
                      onChange={(e) => {
                        const newStatus =  Number(e.target.value);
                        if (selectedFolderId) {
                          onChangeStatus(task.id, newStatus);
                        } else {
                          showFlash("フォルダを選択してください", "error");
                        }
                      }}
                    >
                      <option value={0}>未着手</option>
                      <option value={1}>着手中</option>
                      <option value={2}>完了</option>
                    </select>
                  ) : (
                    // フォルダ未選択の時→ただのテキスト表示
                    <span>
                      {task.status === 0 ? "未着手" :
                      task.status ===1 ? "着手中" :
                      "完了"}
                    </span>
                  )}
                </td>
                <td>
                  {task.due_date ? new Date(task.due_date).toLocaleDateString() : "未設定"}
                </td>
                <td>{new Date(task.created_at).toLocaleDateString()}</td>
                <td>
                  <button className="edit-btn" onClick={() => onEditTask(task)}>🖊️</button>
                  <button className="delete-btn" onClick={() => onDeleteTask(task.id)}>🗑</button>
                </td>
              </tr>
            );
          })
        ) : (
          <tr>
            <td colSpan="5" className="no-tasks">タスクがありません</td>
          </tr>
        )} 
      </tbody>
    </table>
  );

}