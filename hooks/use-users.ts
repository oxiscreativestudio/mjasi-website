// hooks/use-users.ts
import useSWR from "swr"
import { api } from "@/lib/api"

export function useUsers() {
  return useSWR("/authors", () => 
    api.get("/authors").then(res => res.data)
  )
}