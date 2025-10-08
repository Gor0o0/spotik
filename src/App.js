// Импортирм стили для компонента из файла css
import './App.css';

// импортируем компонент Header
import Header from './components/Header';

// Создание основного компонента приложения
function App(){
    //Данная функция буедт возвращать JSX разметку
    return(
        <div className='App'>
          <Header /> {/*РАзмещаем компонент Header в начале страницы */}
            <h1>Spotik - мой первый клон на React</h1>
        </div>
    );
}


// Экспотируем компонента App, что-бы его можно было использовать в других файлах
export default App;
