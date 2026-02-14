import React from 'react'
import { useState } from "react";
import Header from './components/Header'
import ToDoItem from './components/ToDoItem'
import ToDoList from './components/ToDoList'

function App() {
  return (
    <div>
      <Header />
      <ToDoItem />
      <ToDoList />
    </div>
  )
}

export default App