
import './App.css';
import useSWR from 'swr';

// Hàm gọi API và chuyển response thành JSON
const fetcher = (...args) => fetch(...args).then(res => res.json());

// Component hiển thị thông tin một phòng
function Room(props) {
  return (
    <li>
      Room {props.info.room_id}: {props.info.name}, price: {props.info.price}
    </li>
  );
}

function App() {
  // Thay URL bên dưới bằng URL port 8080 của Codespaces
  var api_url = 'https://studious-chainsaw-j4rw6wvp9p6cj5q7-8080.app.github.dev/room';

  const { data, error, isLoading } = useSWR(api_url, fetcher);

  if (error) return <div>Failed to load</div>;
  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="App">
      <header className="App-header">
        <h1>The quick brown fox jumps over the lazy dog</h1>
        <ul>
          {data.rooms.map((item) => (
            <Room key={item.room_id} info={item} />
          ))}
        </ul>
      </header>
    </div>
  );
}

export default App;
