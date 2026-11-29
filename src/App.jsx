import './App.css';

function App() {
  const storeName = "Зоомагазин";
  const phone = "+798765434567";

  return (
    <div className="app">
      <h1>{storeName}</h1>
      <p>У нас есть все для ваших любимцев.</p>
      <p>Звоните нам: {phone}</p>
      <a className="button" href="https://зоомагазин.com">Каталог товаров</a>
    </div>
  );
}

export default App;