import "./FoldersList.css";

export default function FoldersList({ folders, selectedFolderId, onSelectFolder, onEditFolder, onDeleteFolder}) {
  return (
    <ul>
      {folders.map((folder) => (
        <li
          key={folder.id}
          className={`folder-item ${folder.id === selectedFolderId ? "selected" :  ""}`}
          onClick={() => onSelectFolder(folder.id)}
        >
          <span>{folder.title}</span>
          {/* 編集ボタン */}
          <div className="folder-actions">
            <button
            className="edit-btn"
            onClick={(e) => {
              e.stopPropagation();
              onEditFolder(folder);
            }}
            >
              編集
            </button>
            {/* 削除ボタン */}
            <button
            className="delete-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDeleteFolder(folder.id);
            }}
            >
              削除
            </button>
          </div>
          
        </li>
      ))}
    </ul>
  );
}