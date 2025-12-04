import React from 'react';
import {render, screen} from '@testing-library/react';
import TodoItem from '../components/TodoItem';

test('Muestra la tarea correctamente', ()=> {
    render(<TodoItem task={{text: 'Aprender Jest', completed: false}}/>);
    const taskElement = screen.getByText(/Aprender Jest/i);
    expect(taskElement).toBeInTheDocument();
});