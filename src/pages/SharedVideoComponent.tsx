import React, { useEffect, useRef, useState } from 'react';
import LoginPage from './LoginPage';

const VideoComponent: React.FC<{ video: string }> = ({ video }) => {
const videoRef = useRef(null);

//   useEffect(() => {
//     const video = videoRef.current;

//     // if (video && video.requestFullscreen) {
//     //   video.requestFullscreen().catch((err) => {
//     //     console.error("Fullscreen error:", err);
//     //   });
//     // } else if (video && video.webkitRequestFullscreen) {
//     //   // Safari
//     //   video.webkitRequestFullscreen();
//     // } else if (video && video.msRequestFullscreen) {
//     //   // IE11
//     //   video.msRequestFullscreen();
//     // }
//   }, []);

  return (
    <div>
      <video
        ref={videoRef}
        controls
        autoPlay
        width="100%"
        height="100%"
        style={{ objectFit: "cover" }}
      >
        <source src="/protected/shared/Test_case_1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

const SharedVideoComponent: React.FC<{ video: string }> = ({ video }) => {
  const [authenticated, setAuthenticated] = useState(false);
  useEffect(() => {
    const isAuth = sessionStorage.getItem("authenticated") === "true";
    setAuthenticated(isAuth);
  }, []);
  
  if (!authenticated) {
    return <LoginPage onSuccess={() => setAuthenticated(true)} />;
  }
  const videoMapper = {
    testCase1: 'test-case-1.mp4',
    testCase5: 'test-case-5.mp4',
  }

    return <VideoComponent video={videoMapper[video]} />;
};

export default SharedVideoComponent;