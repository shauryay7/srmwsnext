'use client';


import { useState } from 'react';
import { todoData } from './data';


export default function TodoPage() {
    const [todos, setTodos] = useState(todoData);


    const handleToggle = (id) => {
        const newTodos = [];


        for (let i = 0; i < todos.length; i++) {
            if (todos[i].id === id) {
                newTodos.push({ ...todos[i], completed: !todos[i].completed });
            } else {
                newTodos.push(todos[i]);
            }
        }
        setTodos(newTodos);
    };


    const visibleTodos = [];


    for (let i = 0; i < todos.length; i++) {
        if (!todos[i].completed) {
            visibleTodos.push(todos[i]);
        }
    }


    return (
        <div className="p-8 max-w-2xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20">
            <h1 className="text-4xl font-bold mb-8 text-white text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">My Todo List</h1>


            <div className="space-y-4">
                {(() => {
                    const todoElements = [];


                    for (let i = 0; i < visibleTodos.length; i++) {
                        const todo = visibleTodos[i];


                        todoElements.push(
                            <div key={todo.id} className="flex items-center p-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-xl border border-gray-200 hover:shadow-xl hover:scale-[1.02] transition-all duration-200 group">
                                <input
                                    type="checkbox"
                                    checked={todo.completed}
                                    onChange={() => handleToggle(todo.id)}
                                    className="mr-4 w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                                />
                                <span className="text-gray-800 font-medium text-lg group-hover:text-gray-900 transition-colors duration-200">{todo.text}</span>
                            </div>
                        );
                    }
                    return todoElements;
                })()}
            </div>

            {visibleTodos.length === 0 && (
                <div className="text-center mt-8 p-6 bg-green-100/20 rounded-xl border border-green-200/30">
                    <p className="text-2xl font-semibold text-green-300 mb-2">
                        All done! 🎉
                    </p>
                    <p className="text-green-200/80">
                        Great job completing all your tasks!
                    </p>
                </div>
            )}
        </div>
    );
}



