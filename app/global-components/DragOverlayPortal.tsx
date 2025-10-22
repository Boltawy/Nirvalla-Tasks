"use client";
import { DragOverlay } from "@dnd-kit/core";
import { createPortal } from "react-dom";
import { TaskItem } from "../tasks-app/TaskItem";
import { TaskColumn } from "../tasks-app/TasklistColumn";
import { Task, TaskList } from "@/types";

// TODO: Should be abstracted to create a drag overlay for any form of kanban
export default function DragOverlayPortal({ 
  activeTasklist,
  activeTask,
}: {
  activeTasklist: TaskList | null;
  activeTask: Task | null;
}) {
  return (
    <>
      {createPortal(
        <DragOverlay>
          {activeTasklist && <TaskColumn tasklist={activeTasklist} />}
          {activeTask && (
            <TaskItem task={activeTask} listId={activeTask.tasklistId} />
          )}
        </DragOverlay>,
        document.body
      )}
    </>
  );
}
