import S from './SectionCreateNotes.module.css'
import { useState } from 'react'
import { Button } from '../Button/Button'
import { TextArea } from '../TextArea/TextArea'

export function SectionCreateNotes(props) {

    const { value, onChange, onSubmit } = props;
    return(
        <>
        <div className={S["block-create-notes"]}>
                <div className={S["title-block-create"]}>New Note</div>
                <form name='form' onSubmit={onSubmit}>
                    <TextArea value={value} onChange={onChange} id="note-text-field" name='note-text' className={S["area-create-note"]}/>
                    <Button type='submit'  className={S["btn-create-note"]}/>
                </form>
        </div>
        </>
    )
}