"use client"
import { Switch } from "@mui/material"
import { useTodo } from "./todo/todo"
import { IData } from "./types/todoType"
import { useForm } from "react-hook-form"

export default function Home() {
  const { data, deleteUser,addUser } = useTodo()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()

  const onSubmitAddUser=(data:any)=>{
  const formData=new FormData()
  formData.append("name",data.name)
  formData.append("decription",data.decription)
  for(let i=0; i<data.images.length; i++){
    formData.append("Images",data.images[i])
  }
   addUser(formData)
  }


  return (
    <div>
      <form onSubmit={handleSubmit(onSubmitAddUser)}>
        <input {...register("name")} type="text" />
        <input {...register("decription")} type="text" />
        <input {...register("images")} type="file" />
        <button type="submit">save</button>
      </form>
      <div className="mt-5 flex flex-wrap gap-10">
        {data?.map((item: IData) => {
          return (
            <div className="h-100 w-80 shadow" key={item.id}>
              {item.images?.map((img) => {
                return (
                  <div key={img.id}>
                    <img
                      className="h-50 w-full"
                      src={img.imageName}
                      alt={item.name}
                    />
                    <div className="flex justify-center">
                      <button className="m-auto mb-2 mt-5 rounded-[4px] bg-red-600 px-3 py-1 text-white">
                        deleteImages
                      </button>
                    </div>
                  </div>
                )
              })}

              <p className="text-center text-xl font-bold">{item.name}</p>
              <p className="text-center text-[18px] font-medium">
                {item.description}
              </p>

              <div className="flex justify-center gap-3">
                <button onClick={() => deleteUser(item.id)} className="rounded-[5px] bg-red-600 px-4 py-1 text-white">
                  Delete
                </button>
                <button className="rounded-[5px] bg-green-600 px-4 py-1 text-white">
                  Edit
                </button>
                <button className="bg-gray-600 px-4 py-1 text-white">
                  Info
                </button>
                <Switch defaultChecked />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}