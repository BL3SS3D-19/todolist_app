import React from 'react';
import  {render, screen, fireEvent} from '@testing-library/react';
import TodoApp from '../components/TodoApp';

test('Permite al usuario agregar y completar tareas', ()=> {
    render(<TodoApp/>);
    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button');

    fireEvent.change(input, {target: {value: 'Tarea Importante'}});
    fireEvent.click(button);

    const task = screen.getByText(/tarea importante/i);
    expect(task).toBeInTheDocument();

    //Simulamos completar una tarea para que se marque como completada
    fireEvent.click(task);
    expect(task).toHaveClass('completed');// En este ejemplo se le asigna una clase CSS a las tareas terminadas


})