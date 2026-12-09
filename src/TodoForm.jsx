import { createTodoId } from './createTodoId';
import React, { Component } from 'react';

import './NewTodoForm.css';

class TodoForm extends Component {
	constructor(props) {
		super(props);
		this.state = { task: '' };
		this.handleChange = this.handleChange.bind(this);
		this.handleSubmit = this.handleSubmit.bind(this);
	}
	handleChange(evt) {
		this.setState({
			[evt.target.name]: evt.target.value
		});
	}

	handleSubmit(evt) {
		evt.preventDefault();
		this.props.createTodo({ ...this.state, id: createTodoId(), completed: false });
		this.setState({ task: '' });
	}
	render() {
		return (
			<form className="NewTodoForm" onSubmit={this.handleSubmit}>
				<label htmlFor="task">New todo</label>
				<input
					type="text"
					placeholder="new todo"
					id="task"
					name="task"
					value={this.state.task}
					onChange={this.handleChange}
				/>
				<button>add todo</button>
			</form>
		);
	}
}

export default TodoForm;
