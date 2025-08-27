export type Todo = {
    id: number;
    title: string;
    completed: boolean;
    description?: string;
    createdAt?: string;
    tags?: string[];
  };