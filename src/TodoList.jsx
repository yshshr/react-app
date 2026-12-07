const todos=[
    { task: "mow the yard", id: crypto.randomUUID() },
  { task: "Work on Odin Projects", id: crypto.randomUUID() },
  { task: "feed the cat", id: crypto.randomUUID() },
]

export function TodoList(){
  return (
    <ul>
      {todos.map((todo)=>
        <li key={todo.id}>{todo.task}</li>
      )}
    </ul>
  );
}

const months=['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function MonthList(){
  return (
    <ul>
      {months.map((month,index)=>(<li key={index}>{month}</li>))}
    </ul>
  );
}