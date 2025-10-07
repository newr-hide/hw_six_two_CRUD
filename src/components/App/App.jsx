import { useState, useEffect } from 'react'
import { JournalNotes } from '../journalNotes/journalNotes'
import { SectionCreateNotes } from '../SectionCreateNotes/SectionCreateNotes'
import S from './App.module.css'

export function App() {
    async function getDataToServer() {
        const response = await fetch('http://localhost:3000/notes',{
                    method: 'GET',
                    headers: {
                        'Content-Type':'application/json'
                    }})
        const data = await response.json() 
        return data            
    }
        // console.log(getDataToServer())
    useEffect(() => {
        async function fetchData() {
            try {
                const data = await getDataToServer();
                setStateJournalNotes(data);
            } catch (error) {
                console.error('Ошибка при получении данных:', error);
            }
        }

        fetchData();
    }, []);

    // Обновляем данные
    const handleUpdate = async () => {
        try {
            console.log('Обновляем данные');
            const updatedData = await getDataToServer();
            setStateJournalNotes(updatedData);
            setFormState('');
        } catch (error) {
            console.error('Ошибка:', error);
        }
    };

    //Удаление
    async function deleteNoteFromServer(entryId) {
        try {
            const response = await fetch(`http://localhost:3000/notes/${entryId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
    
            
        } catch (error) {
            throw error;
        }
    }
        
    const deleteEntry = async (entryId) => {
        try {
            await deleteNoteFromServer(entryId);
            setStateJournalNotes(prevEntries =>
                prevEntries.filter(entry => entry.id !== entryId)
            );
        } catch (error) {
            alert('Не удалось удалить заметку');
            console.error('Ошибка при удалении:', error);
        }
    }; 
    //Посылаем информацию
    async function sendDataToServer(text) {
        try {
            const response = await fetch('http://localhost:3000/notes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ 
                    id: 0,
                    content: text })
            });
            
        } catch (error) {
            console.error('Ошибка отправки данных:', error);
            throw error;
        }
    }
    
    const handleSubmit = async (event) => {
            event.preventDefault()

            try {
                const noteText = formState.trim()
                // console.log(noteText)
                await sendDataToServer(noteText) 
                console.log('Записка создана')
                setFormState('');
                
            } catch (error) {
                alert(error.message ,'ошибка')
            }
        }
         
    const [stateJournalNotes, setStateJournalNotes] = useState([])
    const [formState, setFormState] = useState('')

    const handleChange = (event) => {
        setFormState(event.target.value);
    };
    
    return(
        <div className={S.app}>
            <JournalNotes onUpdate={handleUpdate} onDelete={deleteEntry} entries={stateJournalNotes}/>
            <SectionCreateNotes onSubmit={handleSubmit} value={formState} onChange={handleChange} />
        </div>
    )
}