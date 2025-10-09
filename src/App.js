// Импортирм стили для компонента из файла css
import './App.css';
import { useState } from 'react';

// импортируем компонент Header
import Header from './components/Header';
import AddTrackForm from './components/AddTrackForm';
import Track from './components/Track';

// Создание основного компонента приложения
function App(){
    // создаем состояние tracks, начальное состояние - будет массив треков
    const [tracks, setTracks] = useState([
        {
            id:1, // Уникальный id для треков
            title: "FeelGoodInc",
            artist: "Gorilazz",
            duration: "3:42"
        },
        {
            id: 2,
            title: "DARE",
            artist: "Gorilazz",
            duration: "4:06"            
        }
    ]);

    // функция добавления нового трека
    function handleAddTrack(newTrack){
        setTracks([...tracks, newTrack]);

    }

    //Данная функция буедт возвращать JSX разметку
    return(
        <div className='App'>
          {/*РАзмещаем компонент Header в начале страницы */}
          <Header /> 
          {/* добавление формы и переача функции handleAddTrack */}
          <AddTrackForm onAddTrack={handleAddTrack} />
          {/* Рендер (отобрадение\вывод) треков динамически () */}
          {tracks.map(track =>(
            <Track 
                key={track.id} //key позволяет отследить уникальный элемент списка
                title={track.title}
                artist={track.artist}
                duration={track.duration}
            />
          ))} 
          
        </div>
    );
}

// Экспотируем компонента App, что-бы его можно было использовать в других файлах
export default App;
