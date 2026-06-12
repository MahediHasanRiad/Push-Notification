import { messagePermission } from "./utils/firebase";



function App() {

  const getToken = async () => {
    const token = await messagePermission()
    console.log('token', token)
  }
  

  return (
    <div>
      <button onClick={getToken}>Get Token</button>
    </div>
  );
}

export default App;
