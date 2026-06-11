import { useState } from "react";
import { requestPermission } from "./utils/firebase-utils";


function App() {

  const [fcmToken, setFcmToken] = useState<any>(null)

  const getToken = async () => {
  try {
    const token = await requestPermission()

    console.log('FCM Token:', token)
  } catch (error) {
    console.error('FCM Error:', error)
  }
}

  return (
    <div>
      <button onClick={getToken}>Get Token</button>
    </div>
  );
}

export default App;
