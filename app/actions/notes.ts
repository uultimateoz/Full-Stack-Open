"use server"

import { redirect } from "next/navigation"
import { addNote, toggleImportance } from "../services/notes"
import { revalidatePath } from "next/cache"

export const createNote = async (formData: FormData) => {
    const content = formData.get("content") as string
    const important = formData.get("important") === "on"
    addNote(content, important)

    revalidatePath("/notes")
    redirect("/notes")
}

export const toggleNoteImportance = async (formData: FormData) => {
    const id = Number(formData.get("id"))
    toggleImportance(id)
    revalidatePath(`/notes/${id}`)
    revalidatePath("/notes")
}
/* 
The call revalidatePath("/notes") tells Next.js to invalidate the cached version of the /notes page. The next time someone requests that route, Next.js will re-render it with fresh data instead of serving the stale build-time version.

As a rule of thumb: whenever a Server Action modifies data that affects a page, pair the mutation with a revalidatePath call for every route that displays that data.

Always test your app with npm run build && npm start before deploying to catch caching issues early. The build output markers (○ for static, ƒ for dynamic) are a helpful indicator of which routes are cached!


*/