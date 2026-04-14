import './TodoItem.css';
import { FaRegCheckCircle } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function TodoItem(props) {
  return (
    <li className="TodoItem">
      <FaRegCheckCircle className={`Icon Icon-check ${props.completed && "Icon-check--active"}`}
        onClick={props.onComplete}/>
      <p className={`TodoItem-p ${props.completed && "TodoItem-p--complete"}`}>
        {props.text}
      </p>
      <MdDelete  className="Icon Icon-delete"
        onClick={props.onDelete}/>
    </li>
  );
}

export { TodoItem };