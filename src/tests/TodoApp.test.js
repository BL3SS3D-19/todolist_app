import React from 'react';
import  {render, screen, fireEvent} from '@testing-library/react';
import TodoApp from '../components/TodoApp';

test('Permite agregar una tarea a la lista', ()=> {
    render(<TodoApp/>)

    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button', {name: /Agregar Tarea/i});

    //Simulamos el ingreso e texto y el click

    fireEvent.change(input, {target: {value: 'Nueva Tarea'}});
    fireEvent.click(button);

    //Verificamos que la tarea aparece en el DOM

    const newTask = screen.getByText(/Nueva Tarea/i);
    expect(newTask).toBeInTheDocument();
})