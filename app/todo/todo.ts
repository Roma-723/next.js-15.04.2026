"use client"

import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

const API = "http://localhost:3000"

export const useTodo = () => {
    const queryClient = useQueryClient()

    const query = useQuery({
        queryKey: ["todos"],
        queryFn: async () => {
            const res = await fetch(`${API}/api/users`)
            return res.json()
        }
    })

    const deleteUserMutation = useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`${API}/api/users?id=${id}`, { method: "DELETE" })
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] })
        }
    })
    const checkUserMutation = useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`${API}/api/users?id=${id}`, { method: "PUT" })
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] })
        }
    })
    const addUserMutation = useMutation({
        mutationFn: async (formData:FormData) => {
            await fetch(`${API}/api/users`, { method: "POST", body: formData })
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["todos"] })
        }
    })


    return { data: query.data, deleteUser: deleteUserMutation.mutate,addUser:addUserMutation.mutate }
}