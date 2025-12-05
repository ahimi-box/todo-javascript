import { useState,useEffect } from "react";
import { getFolders, createFolder as apiCreateFolder, updateFolder, deleteFolder as apiDeleteFolder } from "../api/folders";
import { getAllTasks, getTasksByFolder, createTask, updateTask, deleteTask } from "../api/tasks";
import FolderList from "../components/FoldersList";
import TasksList from "../components/TasksList";
import FlashMessage from "../components/FlashMessage";
import "./Home.css";
import FolderModal from "../components/FolderModal";
import TaskModal from "../components/TaskModal";


export default function Home() {
  // useState([]) → folders という状態を作って空配列で初期化
  // フォルダ一覧
  const [folders, setFolders] = useState([]);
  // 選択中のフォルダID
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  // タスク一覧
  const [tasks, setTasks] = useState([]);
  //  モーダルを開くか閉じるかを true/false で管理するための変数
  // モーダル管理
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  // フォルダ編集モーダル
  const [editingFolder, setEditingFolder] = useState(null);
  // タスクモーダル管理
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  // タスク編集モーダル
  const [editingTask, setEditingTask] = useState(null);
  // フラッシュメッセージ
  const [flashMessage, setFlashMessage] = useState("");
  //success/error
  const [flashType, setFlashType] = useState("success"); 
    
  // useEffect → コンポーネントが初回レンダリングされた後に API へ GET リクエスト
  // フォルダ取得
  useEffect(() => {
    getFolders().then(setFolders).catch(console.error);
  },[]);
  // タスク取得(初期表示は全タスク)
  useEffect(() => {
    if (selectedFolderId) {
      getTasksByFolder(selectedFolderId)
      .then(setTasks)
      .catch(console.error);
    } else {
      getAllTasks()
      .then(setTasks)
      .catch(console.error);
    }
  }, [selectedFolderId]);

  // フラッシュメッセージ
  const showFlash = (msg, type = "success") => {
    setFlashMessage(msg);
    setFlashType(type);

    setTimeout(() => {
      setFlashMessage("");
    }, 3000); //3秒で自動で消える
  }

  const handleSelectFolder = (id) => {
    setSelectedFolderId(id);
  }
  
  const handleDeleteFolder = async (id) => {
    // キャンセルを押したら中止、okなら続ける
    if(!window.confirm("本当に削除しますか？")) return;

    try {
      await apiDeleteFolder(id);
      // フロント側からの状態からも削除して反映
      setFolders(folders.filter(f => f.id !== id));
      // 削除したフォルダが選択中ならリセット
      if (selectedFolderId === id) {
        setSelectedFolderId(null);
      }
      showFlash("フォルダを削除しました！", "success");
    } catch (err) {
      console.error(err);
      showFlash("削除に失敗しました", "error");
    }
  }

  // タスクの状態のみ更新
  const handleChangeStatus = async (taskId, newStatus) => {
    try {
      // 既存タスクを取得
      const task = tasks.find(t => t.id === taskId);
      if (!task) return;
      // statusだけ更新してサーバーに送る
      const updatedTask = await updateTask(selectedFolderId, taskId, { 
        title: task.title,
        due_date: task.due_date,
        status: Number(newStatus) });
      setTasks(tasks.map(t => t.id === taskId ? updatedTask : t));
      showFlash("状態を更新しました", "success");
    } catch (err) {
      console.error(err);
      showFlash("状態の更新に失敗しました", "error");
    }
  };

  // タスク削除
  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("本当に削除しますか？")) return;

    try {
      await deleteTask(taskId);
      setTasks(tasks.filter(t => t.id !== taskId))//状態から削除
      showFlash("タスクを削除しました!", "success");
    } catch (err) {
      console.error(err);
      showFlash("タスク削除に失敗しました", "error");
    }
  };

  return(
    <div className="home-container">
      <aside>
        <h2>Folders</h2>
        <button className="create-btn" onClick={() => {
          setEditingFolder(null);
          setIsFolderModalOpen(true);
        }}>+ フォルダ追加</button>
        {/* onSelectFolder → フォルダを選んだとき
        onEditFolder → 編集ボタン押したとき
        onDeleteFolder → 削除ボタン押したとき */}
        <FolderList
          folders={folders}
          // 編集ボタンを押したとき
          onEditFolder={(folder) => {
            setEditingFolder(folder);
            setIsFolderModalOpen(true);
          }}
          selectedFolderId={selectedFolderId}
          onSelectFolder={handleSelectFolder}
          onDeleteFolder={handleDeleteFolder}
        />
        {/* FolderModalで新規作成・編集を統一 */}
        {isFolderModalOpen && (
          <FolderModal
            mode={editingFolder ? "edit" : "create" }
            initialFolder={editingFolder || {}}
            onSubmit={async (folderData) => { 
              // console.log(folderData);
              if (!folderData.title || folderData.title.trim() === "") {
                showFlash("タイトルは必須です。", "error");
                return;
              }
              if(editingFolder) {
                // 編集の場合
                const updated = await updateFolder
                (editingFolder.id, folderData);
                setFolders(folders.map(f => f.id === updated.id ? updated : f));
              } else {
                // 新規の場合
                const newFolder = await apiCreateFolder({ ...folderData});
                setFolders([...folders, newFolder]);
              }
              // モーダルを閉じる
            setIsFolderModalOpen(false);
            }}
            onClose={() => setIsFolderModalOpen(false)}
          />
        )}
      </aside>

      <main>
        <h2>Tasks</h2>
        {/* selectedFolderId が null のとき（フォルダ未選択時）はボタン自体が表示されない
        フォルダを選択したときだけ表示される */}
        {selectedFolderId && (
          <button
         className="create-btn"
         onClick={() => {
          setEditingTask(null);
          setIsTaskModalOpen(true);
        }}>+ タスク追加</button>
        )}
        
        <TasksList
         tasks={tasks} 
        // 編集ボタンを押したとき
         onEditTask={(task) => {
          setEditingTask(task);
          setIsTaskModalOpen(true);
         }}
         onDeleteTask={handleDeleteTask}
         onChangeStatus={handleChangeStatus}
         selectedFolderId={selectedFolderId}
         showFlash={showFlash}
        />
        {/* TaskModalで新規作成・編集を統一 */}
        {isTaskModalOpen && (
          <TaskModal
            mode={editingTask ? "edit" : "create"}
            initialTask={editingTask || { folder_id: selectedFolderId }}
            onSubmit={async (taskData) => {
              if (!taskData.title || taskData.title.trim() === "") {
                showFlash("タイトルは必須です。", "error");
                return;
              }
              if(editingTask) {
                // 編集の場合
                const updated = await updateTask(selectedFolderId, editingTask.id, taskData);
                setTasks(tasks.map(t => t.id === updated.id ? updated :t ));
              } else {
                // 新規の場合
                const newTask = await createTask({ ...taskData, folder_id: selectedFolderId });
                setTasks([...tasks, newTask]);
              }
              // モーダルを閉じる
              setIsTaskModalOpen(false);
            }}
            onClose={() => setIsTaskModalOpen(false)}
          />          
        )}

      </main>

      <FlashMessage message={flashMessage} type={flashType} /> 
    </div>
  );

}
// export default Home;
