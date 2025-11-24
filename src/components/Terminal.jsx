
import { useEffect, useRef } from 'react';
import { Terminal as xTerminal } from '@xterm/xterm';
import '@xterm/xterm/css/xterm.css';
import socket from '../socket';

const Terminal=()=>{
  const terminalRef=useRef(null);
  const isRendered=useRef(false);
  useEffect(()=>{
    if(isRendered.current) return;
    isRendered.current=true;
    const terminal=new xTerminal({
      rows:20
    });
    terminal.open(terminalRef.current);
    terminal.onData(data=>{
      socket.emit("terminal-input",data);
    })
    socket.on("terminal-output",data=>{
        terminal.write(data);
    })
  },[])

  return (
    <>
      <h1>Terminal Component</h1>
       <div  ref={terminalRef} id="terminal-container"></div>
    </>
 
  )
}


export default Terminal;