import React from 'react';
import { render } from "@testing-library/react";
import TodoList from "../components/TodoList";

test('Genera un snapshot del componente TodoList', ()=>{
    const tasks = [
        { text: 'Tarea 1', completed: false },
        { text: 'Tarea 2', completed: true }
    ];
    const {asFragment} = render(<TodoList tasks={tasks}/>);
    expect(asFragment()).toMatchSnapshot();
});