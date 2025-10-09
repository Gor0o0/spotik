import { useState } from "react";
import './AddTrackForm.css';

function AddTrackForm({onAddTrack}){
    // состояние для всех полей ввода
    const[title, setTitle] = useState('');
    const[artist, setArtist] = useState('');
    const[duration, setDuration] = useState('');

    //обработчик отправки форм
    function handleSubmit(e){
        e.preventDefault(); //предотвращение перезагрузки страницы

        //создаем новый трек
        const newTrack = {
            id:: Date.now(), // простой способ сделать уникальный id (нынешняя дата)
            title,
            artist,
            duration
        };

        onAddTrack(newTrack);

        // очищаем поля ввода
        setTitle('');
        setArtist('');
        setDuration('');
    }

    return(
        <form className="add-track-form" onSubmit={handleSubmit}>
            <input 
            type="text placeh"
                placeholder="Название трека"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required>
            </input>

            <input 
                type="text placeh"
                placeholder="исполнитель"
                value={title}
                onChange={(e) => setArtist(e.target.value)}
                required>
            </input>
            <input 
                type="text placeh"
                placeholder="Длительность"
                value={title}
                onChange={(e) => setDuration(e.target.value)}
                required>
            </input>
        </form>
    )
}

export default AddTrackForm;