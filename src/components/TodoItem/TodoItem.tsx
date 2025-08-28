import type { Todo } from "@/types/todoTypes";
import { Checkbox } from "../Checkbox/Checkbox";

type TodoItemProps = {
  todo: Todo;
};

export default function TodoItem({ todo }: TodoItemProps) {
  const hasLongDescription = (todo.description?.length ?? 0) > 50;

  const truncated = hasLongDescription
    ? `${todo.description!.slice(0, 50)}…`
    : todo.description ?? "";

  const formattedDate = () => {
    if (!todo.createdAt) return "";
    try {
      const d = new Date(todo.createdAt);
      return d.toLocaleString();
    } catch {
      return todo.createdAt;
    }
  };

  return (
    <li
      className="
        rounded-[14px]
        border border-white/20
        bg-white/10
        backdrop-blur-md
        shadow-[0_8px_24px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)]
        px-3 py-2
        m-3
        flex flex-col gap-2
        transition
        hover:-translate-y-[1px]
        hover:shadow-[0_12px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.18)]
        hover:bg-white/15
      "
    >
      <div className="flex items-center gap-2">
        <Checkbox value={todo.completed} id={todo.id} />
        <span className={todo.completed ? "line-through ml-1" : "ml-1"}>
          {todo.title}
        </span>
      </div>

      {todo.description && (
        <div className="text-sm leading-relaxed text-foreground/90 border-t border-white/15 pt-2 mt-1">
          {/* Краткое описание */}
          {!hasLongDescription ? (
            <p>{truncated}</p>
          ) : (
            <>
              <p>{truncated}</p>
              <details className="mt-1">
                <summary className="cursor-pointer select-none inline-flex items-center gap-1 text-sm px-2 py-1 rounded-md border border-white/20 bg-white/10 hover:bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  Подробнее
                </summary>
                <div className="mt-2">{todo.description}</div>
              </details>
            </>
          )}
        </div>
      )}

      {(todo.tags?.length || formattedDate()) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-white/15 pt-2 text-xs text-foreground/80">
          {todo.tags?.length ? (
            <div className="flex flex-wrap items-center gap-2">
              {todo.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-[2px] rounded-full bg-white/10 border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
          {formattedDate && (
            <span className="ml-auto opacity-80">{formattedDate()}</span>
          )}
        </div>
      )}
    </li>
  );
}
