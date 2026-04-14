import React from 'react';
import {AppUI} from './AppUI'
import { TodoProvider } from '../TodoContext';

/* const defaultTodos = [
  {text: 'Cortar', completed: true},
  {text: 'Tomar', completed: true}, 
  {text: '1', completed: false},
  {text: '2', completed: false},
  {text: '3', completed: false},
  {text: '4', completed: false},
]

localStorage.setItem('TODOS_1', JSON.stringify(defaultTodos))*/

/* localStorage.removeItem('TODOS_1')
 */


function App() {

  return (
    <TodoProvider>
      <AppUI/>
    </TodoProvider>
  );
  
}

export default App;
