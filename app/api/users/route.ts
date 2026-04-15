let users = [
  {
    id: 1,
    name: "Ali",
    description: "test",
    isCompleted: false,
    images: [
      {
        id: 1,
        imageName: "https://picsum.photos/200"
      }
    ]
  },
  {
    id: 2,
    name: "Roma",
    description: "hello",
    isCompleted: true,
    images: [
      {
        id: 2,
        imageName: "https://picsum.photos/200"
      }
    ]
  }
]

// GET
export async function GET() {
  return Response.json(users)
}

// POST
export async function POST(req: Request) {
  const formData = await req.formData()

  const name = formData.get("name") as string
  const description = formData.get("description") as string
  const file = formData.get("file") as File | null

  const newUser = {
    id: Date.now(),
    name: name || "",
    description: description || "",
    isCompleted: false,
    images: [
      {
        id: Date.now(),
        imageName: file ? URL.createObjectURL(file) : ""
      }
    ]
  }

  users.push(newUser)

  return Response.json(newUser)
}

// PUT
export async function PUT(req: Request) {
  const body = await req.json()

  users = users.map((e) =>
    e.id === body.id ? { ...e, ...body } : e
  )

  return Response.json({ message: "Updated" })
}

// DELETE
export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = Number(searchParams.get("id"))

  users = users.filter((e) => e.id !== id)

  return Response.json({ message: "Deleted" })
}