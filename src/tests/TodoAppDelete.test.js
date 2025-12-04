import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "../components/TodoApp";

test("Permite eliminar una tarea de la lista", () => {
    render(<TodoApp />);

    const input = screen.getByRole('textbox');
    const button = screen.getByRole('button', { name: /agregar tarea/i });

    // Agregamos dos tareas
    fireEvent.change(input, { target: { value: "Tarea 1" } });
    fireEvent.click(button);

    fireEvent.change(input, { target: { value: "Tarea 2" } });
    fireEvent.click(button);

    // Verificamos que ambas existen
    expect(screen.getByText("Tarea 1")).toBeInTheDocument();
    expect(screen.getByText("Tarea 2")).toBeInTheDocument();

    // Eliminamos la primera (usamos aria-label)
    const deleteButtons = screen.getAllByLabelText("Eliminar tarea");
    fireEvent.click(deleteButtons[0]);

    // Ahora solo queda la segunda
const taskSpan = screen.queryByText('Tarea 1', { selector: 'span' });
expect(taskSpan).not.toBeInTheDocument();
expect(screen.getByText("Tarea 2")).toBeInTheDocument();
});
