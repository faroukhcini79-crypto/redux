import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/taskSlice";

function ListTask() {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector(
    (state) => state.tasksData
  );

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <button onClick={() => dispatch(setFilter("all"))}>All</button>
      <button onClick={() => dispatch(setFilter("done"))}>Done</button>
      <button onClick={() => dispatch(setFilter("notDone"))}>
        Not Done
      </button>

      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}

export default ListTask;
