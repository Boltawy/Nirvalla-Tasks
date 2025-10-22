// import { render, screen, fireEvent, renderHook } from "@testing-library/react";
// import TaskListArea from "../app/global-components/TaskListArea";
// import {
//   TaskListProvider,
//   tasklistContext,
// } from "../app/context/TasklistContext";
// import { UserProvider } from "../app/context/UserContext";
// import NoWrap from "../app/global-components/NoWrap";
// import { TaskItem } from "@/app/global-components/TaskItem";
// import { Task } from "../types";
// import { TaskList } from "../types";
// import { useContext } from "react";

// // Provide mock tasklists and tasks
// const mockTasklists: TaskList[] = [
//   {
//     _id: "1",
//     title: "testTasklist1",
//     createdAt: new Date(),
//     updatedAt: new Date(),
//     userId: "1",
//     deletedAt: null,
//     tasks: [
//       {
//         _id: "1",
//         title: "testTask1",
//         completedAt: null,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//         userId: "1",
//         tasklistId: "1",
//         parentId: null,
//         deletedAt: null,
//       },
//       {
//         _id: "2",
//         title: "testTask2",
//         completedAt: null,
//         createdAt: new Date(),
//         updatedAt: new Date(),
//         userId: "1",
//         tasklistId: "1",
//         parentId: null,
//         deletedAt: null,
//       },
//     ],
//     isDefault: false,
//   },
//   {
//     _id: "2",
//     title: "testTasklist2",
//     createdAt: new Date(),
//     updatedAt: new Date(),
//     userId: "1",
//     deletedAt: null,
//     tasks: [],
//     isDefault: false,
//   },
// ];

// // describe("Task Item", () => {
// //   it("Should change state when a task is dragged", () => {
      
// //       render(
// //           <UserProvider>
// //         <tasklistContext.Provider value={{ tasklists: mockTasklists, setTaskLists: () => {}}} >
// //           <TaskItem task={mockTasklists[0].tasks[0]} listId="1" />
// //           <TaskItem task={mockTasklists[0].tasks[1]} listId="1" />
// //         </tasklistContext.Provider>
// //       </UserProvider>
// //     );
// //     const { result } = renderHook(() => useContext(tasklistContext), { wrapper: UserProvider,  });
// //     // const tasklists = result.current.tasklists;
// //     console.log(result)

// //     const taskItem = screen.getByTestId("testTask1");
// //     const taskItem2 = screen.getByTestId("testTask2");

// //     fireEvent.dragStart(taskItem);
// //     fireEvent.dragOver(taskItem2);
// //     fireEvent.drop(taskItem2);

// //     expect(taskItem.textContent).toBe("testTask1");
// //     expect(taskItem2.textContent).toBe("testTask2");
// //   });
// // });



// test("Should change state when a task is dragged", () => {
  

//   // Debug helper component to observe context after actions
//   const ContextInspector = () => {
//     const { tasklists } = useContext(tasklistContext);
//     return <div data-testid="context-value">{JSON.stringify(tasklists)}</div>;
//   };

//   const setTasklists = jest.fn();


//   render(
//     <UserProvider>
//       <tasklistContext.Provider
//         value={{ tasklists: mockTasklists, setTaskLists: setTasklists }} 
//       >
//         <TaskItem task={mockTasklists[0].tasks[0]} listId="1" />
//         <TaskItem task={mockTasklists[0].tasks[1]} listId="1" />
//         <ContextInspector />
//       </tasklistContext.Provider>
//     </UserProvider>
//   );

//   const taskItem = screen.getByTestId("testTask1");
//   const taskItem2 = screen.getByTestId("testTask2");
//   const check1 = screen.getByTestId("check1")

//   // fireEvent.dragStart(taskItem);
//   // fireEvent.dragOver(taskItem2);
//   // fireEvent.drop(taskItem2);
//   fireEvent.click(check1);

//   // If drag logic calls setTaskLists, verify that
//   expect(setTasklists).toHaveBeenCalled();

//   // Or inspect the updated context (if TaskItem directly mutates it)
//   // const contextValue = JSON.parse(screen.getByTestId("context-value").textContent);
//   // expect(contextValue).toHaveLength(1);
// });


