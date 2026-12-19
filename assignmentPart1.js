/*
1)  A Native implementation  that decides when we can excute the callback,
the main thread is still running and the callback is executed when the main thread is free.
   

2)libuv is a cross-platform C library used by Node.js, and it helps to excute the Asynchronous fun.


3)By using the thread pool that excutes them and the the main thread is still running and ,
the callback is executed when the main thread is free.
, uses the event loop to handle the callback using its phases 

4)What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)

callstack : it has stack to manage the functions
Event Queue:  stores callbacks of completed asynchronous operations until they are ready to be executed


Event Loop:The Event Loop continuously checks whether the Call Stack is empty 
and moves ready callbacks from the appropriate queues to the Call Stack for execution
5) Group of  background threads that are used to perform asynchronous I/O operations in Node.js,
$env:UV_THREADPOOL_SIZE=8
node server.js ,,,,,,,,,
 process.env.UV_THREADPOOL_SIZE = 8;

6) How Does Node.js Handle Blocking and Non-Blocking Code Execution?

Blocking: node stops executing the code until the current operation is completed,
 which can lead to performance issues if the operation takes a long time.
Non-Blocking: node can continue executing other code while waiting for the operation to complete,
 allowing for better performance and responsiveness in applications that require I/O operations or
  other time-consuming tasks.

*/