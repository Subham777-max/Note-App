import { useEffect, useState } from "react";
import Notes from "./Notes";
import NotesForm from "./NotesForm";
const notesKey='article';
function NotesBody(){
    const [notes, setNotes] = useState(()=>{
    try {
            const rawData = localStorage.getItem(notesKey);
            if (!rawData) return [];
            return JSON.parse(rawData);
        } catch (error) {
            console.error("Error parsing todos from localStorage:", error);
            return [];
        }
    }
  );

  useEffect(() => {
    localStorage.setItem(notesKey, JSON.stringify(notes));
  }, [notes]);
    return(
        <>
            <main className="h-screen w-screen flex flex-col md:flex-row items-center bg-white">
                <div className="flex-[0.5] p-6 w-full h-full bg-black">
                    <h1 className="text-white md:mt-10 text-4xl">Write Note :-</h1>
                    <NotesForm setNotes={setNotes} notes={notes} />
                </div>
                <div className="flex-1 p-6 w-full h-full border-t-2 md:border-l-2 md:border-t-transparent border-white bg-black">
                    <Notes notes={notes} setNotes={setNotes}/>
                </div>
            </main>
        </>
    )
}
export default NotesBody;