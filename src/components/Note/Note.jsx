import S from './Note.module.css'
import { Button } from '../Button/Button'

export function Note({data, onDelete}) {
    const handleDelete = () => {
        onDelete(data.id);
    }
   
    return(
        <>
        <div className={S["card-note"]}>
            <div className={S.note} >
                {data.content}
            </div>
            <Button onClick={handleDelete} className={S["btn-close"]}/>
        </div>
        </>
    )
}