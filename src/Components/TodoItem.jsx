import React from 'react'
import "./Todo.css"

const TodoItem = ({ data, index, deleteItem,editItem }) => {
  return (
    <div className="list-holder">
      <div>
        <ul>
          <li>{data}</li>
        </ul>
      </div>

      <div className="list-btn">
        <button className="edit" onClick={() => editItem(index)}>
          Edit
        </button>
        <button className="del" onClick={() => deleteItem(index)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem
