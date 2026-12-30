import { useState } from "react";
import { EditIcon, DeleteIcon } from "./icons/Icons";

const UsersTable = (props) => {
  const { editUser, deleteUser } = props;
  const [users, setUsers] = useState(props.users);
  const [searchKey, setSearchKey] = useState("");

  const searchUser = (evt) => {
    setSearchKey(evt.target.value);
    if (searchKey.length > 0) {
      setUsers(
        users.filter(
          (user) =>
            user.name.includes(searchKey) ||
            user.age.includes(searchKey) ||
            user.email.includes(searchKey)
        )
      );
    } else {
      setUsers(users);
    }
  };

  return (
    <div className="container">
      <div className="grid grid-cols-2 d-flex justify-content-end">
        <div className="form-field">
          <input
            className="form-control"
            id="search"
            placeholder="Search User..."
            value={searchKey}
            onChange={(e) => searchUser(e)}
          />
        </div>
        <div>
          <button
            className="btn btn-outline theme-primary text-right btn-lg"
            data-bs-toggle="dialog"
            data-bs-target="#userFormDialog"
          >
            Add User +
          </button>
        </div>
      </div>
      <br />
      <div className="table-card">
        <table className="table table-hover table-striped">
          <thead>
            <tr>
              <th> Name </th>
              <th> Age </th>
              <th> Email </th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => {
                return (
                  <tr key={index}>
                    <td>{user.name} </td>
                    <td>{user.age} </td>
                    <td>{user.email} </td>
                    <td>
                      <button
                        title="Edit"
                        className="btn btn-sm"
                        onClick={() => editUser(user)}
                        data-bs-toggle="dialog"
                        data-bs-target="#userFormDialog"
                      >
                        <EditIcon width={20} height={20} />
                      </button>
                      <button
                        title="Delete"
                        className="btn btn-sm"
                        onClick={() => deleteUser(user)}
                      >
                        <DeleteIcon width={20} height={20} />
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4"> No users </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
