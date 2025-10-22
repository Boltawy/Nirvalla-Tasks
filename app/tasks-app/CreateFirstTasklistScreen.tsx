"use client";
import { useContext } from "react";
import { tasklistContext } from "../context/TasklistContext";
import Image from "next/image";
import NoWrap from "../global-components/ui/NoWrap";
import { Button } from "../global-components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

export const CreateYourFirstTasklistScreen = ({}) => {
  const { addTaskList } = useContext(tasklistContext);
  return (
    <>
      <div className="relative w-full h-screen flex flex-col justify-center gap-2 px-8 items-center overflow-hidden bg-gray-100">
        <Image
          src="/Task-bro.svg"
          className="opacity-80"
          alt="nirvalla logo"
          width={400}
          height={400}
        />
        <h3 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl pb-1 text-gray-700 text-center">
          Welcome to <NoWrap className="">Nirvalla Tasks</NoWrap>
        </h3>
        <h4 className="pb-6 text-gray-600">
          Start organizing your life by creating your first Tasklist.
        </h4>{" "}
        <Button
          variant="medieum"
          size="lg"
          onClick={() => addTaskList({ isDefault: true })} //TODO assign list as default, Need to change context handler
        >
          <Plus />
          Add tasklist
        </Button>
        <Link
          href="https://storyset.com/work"
          className="absolute bottom-5 right-5 text-gray-300 hidden md:block"
        >
          illustration by Storyset
        </Link>
      </div>
    </>
  );
};
