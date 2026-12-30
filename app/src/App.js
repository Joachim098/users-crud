import "./App.css";
import { useState } from "react";
import UsersTable from "./components/UsersTable";
import UserForm from "./components/UserForm";

function App() {
  const users = [
    {
      name: "John",
      age: "20",
      email: "john@test.com",
    },
    {
      name: "Eric",
      age: "25",
      email: "eric@test.com",
    },
    {
      name: "Nancy",
      age: "30",
      email: "nancy@test.com",
    },
  ];

  const [user, setUser] = useState({});
  const [edit, setEdit] = useState(false);

  const editUser = (user) => {
    setUser(user ?? {});
    setEdit(user ? true : false);
  };

  return (
    <div className="container pt-5 text-center">
      <h1 className="mb-10">Users CRUD</h1>
      <UsersTable users={users} editUser={editUser} />
      <UserForm edit={edit} user={user} />
    </div>
  );
}

export default App;
