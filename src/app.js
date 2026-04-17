import * as React from 'react';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';

function App() {
  const roomID = "Studymate_Batch_2026";
  const myMeeting = async (element) => {
    const appID = 123456789;
    const serverSecret = "your_server_secret";
    const userID = Math.floor(Math.random() * 10000) + "";
    const userName = "Student_" + userID;
    
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret, roomID, userName);
    const zp = ZegoUIKitPrebuilt.create(kitToken);
    zp.joinRoom({
      container: element,
      sharedLinks: [{ name: 'Class Link', url: window.location.href }],
      scenario: { mode: ZegoUIKitPrebuilt.GroupCall },
    });
  };

  return <div ref={myMeeting} style={{ width: '100vw', height: '100vh' }}></div>;
}
export default App;