import { useQuery } from "@tanstack/react-query";
import * as todosApi from "../api/todos";
export function useToDos () {
    return useQuery({
        queryKey: ["todos"],
        queryFn: todosApi.getTodos,
    })
}