import { Note } from '../Note/Note'
import S from './JournalNotes.module.css'
import { Button } from '../Button/Button'

export function JournalNotes({entries, onDelete, onUpdate}) {
    return(
        
        <>
        <div className={S["journal-notes"]}>
            <div className={S["title-update"]}>
                <div className={S.title}>Notes</div>
                <Button onClick={onUpdate} className={S["update"]}/>
            </div>
            <div className={S["list-notes"]}>
                {entries.map((entry) => (
                    <Note onDelete={onDelete} key={entry.id} data={entry}/>
                ))}
            </div>      

        </div>
        </>
    )
}