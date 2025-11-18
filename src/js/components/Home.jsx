import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";


//create your first component

const Home = () => {

	//guardo lo datos ingresados y agrego array vacio para almacenar las tareas

	const [inputValue, setInputValue] = useState("");
	const [todos, setTodos] = useState([]);

	// mensaje si no hay tareas ingresadas

	let mensaje = null;

	if (todos.length === 0) {
		mensaje = "No hay tareas, añadir tareas";
	}

	return (

		<div className="container">

			<h1 className="mt-5 mb-5">todos</h1>

			<ul className="mx-auto">
				<li><input className="w-100" type="text" placeholder="What do you need?" onChange={(e) => setInputValue(e.target.value)} // capturo la info del input con onChange
					value={inputValue}
					onKeyPress={(e) => {
						if (e.key === "Enter") { //si el usuario presiona enter, hice una condicional que detecta por medio de trim si el campo está vacío y que no guarde la tarea vacia

							if (inputValue.trim().length === 0) {
								console.log("el usuario no ha ingresado datos");
								return;
							}

							setTodos(todos.concat(inputValue)); //de lo contrario, guardará la tarea concantenando el todo con el inputValue
							setInputValue("")
						}
					}}
				></input>

				</li>

				{todos.map((items, index) => ( //mapeamos el array de los todos, mediante onClick, el icono (que aparecerá al lado de los items) servirá para eliminarlos, por eso el todos.filter
					<li className="d-flex justify-content-between">
						{items} <IoCloseOutline className="delete-icon" onClick={() => setTodos(todos.filter((t, currentIndex) => index != currentIndex))} />
					</li>
				))}

				<li className="contador"> {todos.length} item left</li>

			</ul>

			{mensaje && <p>{mensaje}</p>}
		</div>
	);
};

// por último, coloqué un contador que trabaja con el mismo array de todos, para contar las tareas y luego renderizo el mensaje de mi variable "mensaje"

export default Home;