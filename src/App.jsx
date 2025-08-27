import { useEffect, useState } from 'react';
import { ReactComponent as EnterIcon } from './assets/icons/enterImg.svg';
import WebStream from './components/web-steam';
import './App.css';

function App() {
  const [inputData, setInputData] = useState('');
  if (inputData?.toLowerCase().includes("@meta")) {
    alert('AI invoked..!')
  }

  return (
    <div className="bg-[#485679] text-white p-4 min-h-screen w-screen justify-center flex flex-col gap-2 items-center ">
      {/* {inputData} */}
      {/* <div className="flex flex-row gap-3 bg-[#3b4a6c] rounded-md px-4 py w-100 h-10 items-center  ">
        <input
          style={{
            width: "100%",
            height: "100%",
            paddingLeft: "1rem",
            borderRadius: "inherit",
            outline: "none",
            boxShadow: "none",
          }}
          placeholder="Search..."
          onChange={(e) => setInputData(e.target.value)}
          type="text"
        />
        <div
          className="bg-[#3b4a6c] flex items-center justify-center mr-4 cursor-pointer h-full rounded-md pr-4"
        >
          <EnterIcon width={"2.5em"} height={"2.5em"} fill="#fff" />
        </div>
      </div> */}
      <div className='my-10 font-bold' style={{ marginTop: "10px" }}>
        AI Powered Image Detection
      </div>
      <WebStream />

    </div>
  );
}

export default App;
