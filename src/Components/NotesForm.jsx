import { useState } from "react";

function NotesForm({ notes,setNotes }){
    const [title,setTitle]=useState('');
    const [work,setWork]=useState('');
    function handlesubmit(e){
        e.preventDefault();
        const obj=[...notes,{id:Date.now(),title:title,note:work}];
        setNotes(obj);
        setTitle('');
        setWork('');
    }
    return(
        <>
            <form className="w-full text-black h-full mt-5 flex flex-col gap-5" onSubmit={handlesubmit}>
                <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Write note title" className="w-full py-3 px-4 rounded-lg" />
                <input type="text" value={work} onChange={(e)=>setWork(e.target.value)} placeholder="Write note" className="w-full px-4 py-6 rounded-lg"/>
                <button type="submit" className="bg-white py-2 rounded-lg font-bold">Add Note</button>
            </form>
        </>
    )
}
export default NotesForm;