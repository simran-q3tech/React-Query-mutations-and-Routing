import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import UserList from './pages/userListPage';
import EditUserPage from './pages/editUserPage';
import AddUserPage from './pages/addUserPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserList/>}/>
        <Route path="/add" element={<AddUserPage/>}/>
        <Route path="/edit/:id" element={<EditUserPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
