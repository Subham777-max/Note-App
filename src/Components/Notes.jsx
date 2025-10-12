import './Notes.css'
import bg from "../Image/bg-note.webp"
function Notes({ notes,setNotes }){
    function handleClick(id){
        const newObjarr=notes.filter((note)=> note.id !== id);
        setNotes(newObjarr);
    }
    return(
        <>
            <div id="Notes-container" className="w-full h-full flex flex-wrap gap-5 p-4 text-black overflow-auto">
                {notes.map((ele)=>{
                    return(
                        <div key={ele.id} className={`w-[13.5rem] relative overflow-auto p-6 rounded-br-[2.5rem] rounded-bl-[2rem] h-64 bg-cover `} style={{ backgroundImage: `url(${bg})` }}>
                            <h1 className='text-2xl'>{ele.title}</h1>
                            <p className='text-gray-600'>{ele.note}</p>
                            <button onClick={()=>handleClick(ele.id)} className='bg-red-500 text-white p-2 w-[7.5rem] rounded-xl absolute bottom-2 left-1/2 -translate-x-[50%]'>Delete Note</button>
                        </div>
                    )
                })}
            </div>
        </>
    )
}
export default Notes;