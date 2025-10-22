"use client";
import { If, Then, Else } from "react-if";
import { CreateYourFirstTasklistScreen } from "./CreateFirstTasklistScreen";
import LoadingScreen from "../global-components/LoadingScreen";
import { useContext, useEffect, useState } from "react";
import { tasklistContext } from "../context/TasklistContext";
import TasklistArea from "./TasklistArea";
import { UserContext } from "../context/UserContext";

export default function TasksApp() {
  const { token, userIsLoading, setUserIsLoading } = useContext(UserContext);
  const { tasklists, fetchData } = useContext(tasklistContext);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setUserIsLoading(true);
    setIsLoading(true);
    fetchData();
    setIsLoading(false);
  }, [token]);
  return (
    <>
      <If condition={token && userIsLoading || isLoading}>
        <Then>
          <LoadingScreen />
        </Then>
        <Else>
          <If condition={tasklists.length === 0}>
            <Then>
              <CreateYourFirstTasklistScreen />
            </Then>
            <Else>
              <TasklistArea />
            </Else>
          </If>
        </Else>
      </If>
    </>
  );
}
