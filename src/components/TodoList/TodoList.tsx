import { getTodos } from "@/api/TodoApi";
import TodoItem from "../TodoItem/TodoItem";
import styles from "./TodoList.module.css";
import type { Todo } from "@/types/todoTypes";

export const dynamic = "force-dynamic"; // гарантируем SSR при каждом запросе

export default async function TodoList() {
  // Имитация данных на сервере (SSR по умолчанию в app router)
  const {data: todos} = await getTodos<{data: Todo[]}>();

  return (
    <main className={styles.main}>
      <h1>Todos (SSR)</h1>
      <ul className={styles.list}>
        {todos &&  todos.map((t) => (
          <TodoItem key={t.id} todo={t} />
        ))}
      </ul>
    </main>
  );
}
