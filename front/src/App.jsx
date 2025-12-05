import { Routes,Route } from "react-router-dom";
import Home from "./pages/Home";

function App() {
  return(
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );

}
 
// 「App というコンポーネントを、他のファイルで使えるようにする」という宣言です。
export default App;
