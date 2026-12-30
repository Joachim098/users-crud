import { useState, useEffect } from "react";

const UserForm = (props) => {
  const [user, setUser] = useState({
    name: "",
    age: "",
    email: "",
  });

  const userFields = [
    {
      type: "text",
      id: "name",
      name: "name",
      label: "Name",
      placeholder: "Name",
    },
    {
      type: "Number",
      id: "age",
      name: "age",
      label: "Age",
      placeholder: "Age",
    },
    {
      type: "email",
      id: "email",
      name: "email",
      label: "Email",
      placeholder: "test@test.com",
    },
  ];

  const handleInput = (e) => {
    let { name, value } = e.target;
    switch (name) {
      case "name":
        setUser({ ...user, name: value });
        break;
      case "age":
        setUser({ ...user, age: value });
        break;
      case "email":
        setUser({ ...user, email: value });
        break;
      default:
        break;
    }
  };

  const submit = (e) => {
    e.preventDefault();
    console.log(user);
  };

  useEffect(() => {
    if (props.user) {
      setUser({
        name: props.user.name ?? "",
        age: props.user.age ?? "",
        email: props.user.email ?? "",
      });
    }
  }, [props.user]);

  return (
    <form onSubmit={(e) => submit(e)} className="container">
      <dialog
        className="dialog"
        id="userFormDialog"
        aria-labelledby="userFormDialog"
      >
        <div className="dialog-header">
          <h1 className="dialog-title">
            {props.edit ? "Edit User" : "Create User"}{" "}
          </h1>
        </div>
        <div className="dialog-body">
          <div className="form-field">
            {userFields.map((field) => {
              return (
                <div className="form-field my-2" key={field.id}>
                  <label> {field.label} </label>
                  <input
                    required
                    className="form-control"
                    name={field.name}
                    placeholder={field.placeholder}
                    value={
                      field.name === "name"
                        ? user.name
                        : field.name === "age"
                        ? user.age
                        : user.email
                    }
                    onChange={(e) => handleInput(e)}
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div className="dialog-footer">
          <button
            type="button"
            className="btn-solid theme-secondary"
            data-bs-dismiss="dialog"
          >
            Close
          </button>
          <button type="submit" className="btn-solid theme-primary">
            Save
          </button>
        </div>
      </dialog>
    </form>
  );
};

export default UserForm;
